from fastapi import APIRouter, HTTPException, UploadFile, File, Form
import os
from pydantic import BaseModel
from typing import Dict, Any, List
from services.storage_service import get_category_data, add_category_data, delete_category_data
from services.rag_service import add_memory, search_memory, delete_memory, get_memory_stats, clear_vector_memory, delete_memory_by_source
from services.document_parser import DocumentParser
from core.security import _fernet_instance

router = APIRouter()

class DataItem(BaseModel):
    category: str # "health", "finance", "profile"
    data: Dict[str, Any]

class NoteItem(BaseModel):
    text: str
    metadata: Dict[str, Any] = {}

class SearchQuery(BaseModel):
    query: str

# IMPORTANT: Specific routes must come BEFORE wildcard /{category} routes

# Vault File List Endpoint — must be defined before /{category} wildcard
@router.get("/files")
async def get_uploaded_files():
    try:
        files = {"healthcare": [], "education": [], "personal": [], "financial": []}
        for cat in files.keys():
            vault_dir = os.path.join("vault", cat)
            if os.path.exists(vault_dir):
                cat_files = os.listdir(vault_dir)
                files[cat] = [f.replace(".enc", "") for f in cat_files if f.endswith(".enc")]
        return {"files": files}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.delete("/files/{category}/{filename}")
async def delete_uploaded_file(category: str, filename: str):
    try:
        # Prevent path traversal
        if ".." in filename or "/" in filename or "\\" in filename:
            raise HTTPException(status_code=400, detail="Invalid filename")
            
        # frontend usually strips .enc
        safe_filename = filename if filename.endswith(".enc") else f"{filename}.enc"
        file_path = os.path.join("vault", category, safe_filename)
        
        print(f"Attempting vector deletion for path: {file_path}")
        if os.path.exists(file_path):
            os.remove(file_path)
            
            # Prune associated memory vectors
            original_name = safe_filename.replace(".enc", "")
            delete_memory_by_source(original_name)
            
            return {"status": "success", "message": f"Deleted {original_name}"}
        else:
            raise HTTPException(status_code=404, detail="File not found on disk")
    except Exception as e:
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=400, detail=str(e))

# AI Processing System Endpoints
@router.get("/processing-status")
async def get_processing_status():
    return get_memory_stats()

@router.post("/reprocess")
async def reprocess_all_documents():
    try:
        clear_vector_memory()
        chunks_added = 0
        docs_indexed = 0
        vault_base = "vault"
        
        if not os.path.exists(vault_base):
            return {"status": "success", "message": "No vault to process."}

        for category in os.listdir(vault_base):
            cat_dir = os.path.join(vault_base, category)
            if os.path.isdir(cat_dir):
                for filename in os.listdir(cat_dir):
                    if filename.endswith(".enc"):
                        file_path = os.path.join(cat_dir, filename)
                        with open(file_path, "rb") as f:
                            encrypted_data = f.read()
                        
                        try:
                            decrypted_data = _fernet_instance.decrypt(encrypted_data)
                            original_filename = filename.replace(".enc", "")
                            extracted_text = DocumentParser.parse_file(decrypted_data, original_filename)
                            
                            chunks = [extracted_text[i:i+1000] for i in range(0, len(extracted_text), 1000)]
                            for chunk in chunks:
                                if chunk.strip():
                                    add_memory(
                                        text=chunk,
                                        metadata={"source": original_filename, "type": "document", "category": category}
                                    )
                                    chunks_added += 1
                            docs_indexed += 1
                        except Exception as parse_error:
                            print(f"Skipping {filename} due to parse error: {parse_error}")
                            pass

        return {
            "status": "success",
            "message": f"Reprocessed {docs_indexed} documents into {chunks_added} memory vectors."
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to reprocess vault: {str(e)}")

# Standard Encrypted Data Endpoints
@router.get("/{category}")
async def get_data(category: str):
    data = get_category_data(category)
    return {"category": category, "data": data}

@router.post("/")
async def save_data(item: DataItem):
    add_category_data(item.category, item.data)
    return {"status": "success"}

@router.delete("/{category}/{index}")
async def delete_data(category: str, index: int):
    success = delete_category_data(category, index)
    if not success:
        raise HTTPException(status_code=404, detail="Item not found or invalid index")
    return {"status": "success"}

# Vector DB Memory Endpoints
@router.post("/memory")
async def save_memory(item: NoteItem):
    memory_id = add_memory(item.text, item.metadata)
    return {"status": "success", "memory_id": memory_id}

@router.post("/memory/search")
async def query_memory(search: SearchQuery):
    results = search_memory(search.query, n_results=10)
    return {"results": results}

@router.delete("/memory/{memory_id}")
async def remove_memory(memory_id: str):
    success = delete_memory(memory_id)
    if not success:
        raise HTTPException(status_code=404, detail="Memory not found")
    return {"status": "success"}

# File Upload Endpoint (text extraction → RAG)
@router.post("/upload")
async def upload_file(file: UploadFile = File(...), category: str = Form("personal")):
    try:
        content = await file.read()
        extracted_text = DocumentParser.parse_file(content, file.filename)
        
        chunks = [extracted_text[i:i+1000] for i in range(0, len(extracted_text), 1000)]
        
        memory_ids = []
        for chunk in chunks:
            if chunk.strip():
                mem_id = add_memory(
                    text=chunk, 
                    metadata={"source": file.filename, "type": "document", "category": category}
                )
                memory_ids.append(mem_id)
                
        return {
            "status": "success", 
            "filename": file.filename, 
            "chunks_processed": len(memory_ids),
            "category": category
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
