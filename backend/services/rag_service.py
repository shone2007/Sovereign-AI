import os
import uuid
import json
import time
import numpy as np
from sentence_transformers import SentenceTransformer
from core.config import settings
from core.security import encrypt_data, decrypt_data

# Initialize embedding model locally
model = SentenceTransformer('all-MiniLM-L6-v2')

MEMORY_FILE = os.path.join(settings.STORAGE_DIR, "vector_memory.json")

def _load_memory():
    if not os.path.exists(MEMORY_FILE):
        return []
    try:
        with open(MEMORY_FILE, 'r') as f:
            return json.load(f)
    except:
        return []

def _save_memory(data):
    with open(MEMORY_FILE, 'w') as f:
        json.dump(data, f)

def cosine_similarity(v1, v2):
    return np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2) + 1e-10)

def add_memory(text: str, metadata: dict = None) -> str:
    """Stores text embedding and encrypted text locally"""
    memory_id = str(uuid.uuid4())
    embedding = model.encode(text).tolist()
    
    # Encrypt the plain text
    encrypted_text = encrypt_data(text)
    
    if metadata is None:
        metadata = {}
    
    memory_item = {
        "id": memory_id,
        "embedding": embedding,
        "encrypted_text": encrypted_text,
        "metadata": metadata
    }
    
    data = _load_memory()
    data.append(memory_item)
    _save_memory(data)
    
    return memory_id

def search_memory(query: str, n_results: int = 3, category: str = None) -> list:
    """Searches memory and decrypts results"""
    data = _load_memory()
    if not data:
        return []

    # Record point of access
    try:
        with open(os.path.join(settings.STORAGE_DIR, "last_access.txt"), "w") as f:
            f.write(str(time.time()))
    except:
        pass

    query_embedding = model.encode(query)
    
    results_with_scores = []
    for item in data:
        if category and item.get("metadata", {}).get("category") != category:
            continue
            
        item_emb = np.array(item["embedding"])
        score = cosine_similarity(query_embedding, item_emb)
        results_with_scores.append((score, item))
    
    # Sort by descending score
    results_with_scores.sort(key=lambda x: x[0], reverse=True)
    top_results = results_with_scores[:n_results]
    
    decrypted_results = []
    for score, item in top_results:
        try:
            decrypted = decrypt_data(item["encrypted_text"])
            decrypted_results.append({
                "id": item.get("id", ""),
                "text": decrypted,
                "metadata": item.get("metadata", {}),
                "score": float(score)
            })
        except Exception as e:
            print(f"Decryption error: {e}")
            pass

    return decrypted_results

def delete_memory(memory_id: str) -> bool:
    """Deletes a memory item by ID"""
    data = _load_memory()
    original_length = len(data)
    data = [item for item in data if item.get("id") != memory_id]
    
    if len(data) < original_length:
        _save_memory(data)
        return True
    return False

def delete_memory_by_source(filename: str) -> bool:
    """Deletes all memory chunks associated with a specific file source."""
    data = _load_memory()
    original_length = len(data)
    data = [item for item in data if item.get("metadata", {}).get("source") != filename]
    
    if len(data) < original_length:
        _save_memory(data)
        return True
    return False

def get_memory_stats() -> dict:
    """Calculate the status of the local RAG engine."""
    data = _load_memory()
    
    embeddings_generated = len(data)
    sources = set()
    for mem in data:
        src = mem.get("metadata", {}).get("source")
        if src:
            sources.add(src)
            
    last_access_time = "Never"
    access_file = os.path.join(settings.STORAGE_DIR, "last_access.txt")
    
    if os.path.exists(access_file):
        try:
            with open(access_file, "r") as f:
                atime = float(f.read().strip())
            diff = time.time() - atime
            if diff < 60:
                last_access_time = "Just now"
            elif diff < 3600:
                last_access_time = f"{int(diff/60)} minutes ago"
            elif diff < 86400:
                last_access_time = f"{int(diff/3600)} hours ago"
            else:
                last_access_time = f"{int(diff/86400)} days ago"
        except:
            pass
            
    return {
        "embeddings_generated": embeddings_generated,
        "documents_indexed": len(sources),
        "last_access_time": last_access_time
    }

def clear_vector_memory():
    """Wipe the local vector database entirely."""
    _save_memory([])
