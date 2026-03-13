from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from core.config import settings
from core.security import _fernet_instance
from routers import chat, data
from services.document_parser import DocumentParser
from services.rag_service import add_memory

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="A local-first, privacy-preserving AI assistant.",
    version="1.0.0",
)

# CORS required for frontend running on different port (Vite default 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat.router, prefix=f"{settings.API_V1_STR}/chat", tags=["chat"])
app.include_router(data.router, prefix=f"{settings.API_V1_STR}/data", tags=["data"])

@app.get("/")
def read_root():
    return {"message": "Personal Sovereign AI Backend is running locally!"}

@app.post("/upload-file")
async def upload_file_endpoint(file: UploadFile = File(...), category: str = Form("personal")):
    try:
        content = await file.read()
        encrypted_data = _fernet_instance.encrypt(content)
        
        vault_dir = os.path.join("vault", category)
        os.makedirs(vault_dir, exist_ok=True)
        
        file_path = os.path.join(vault_dir, f"{file.filename}.enc")
        with open(file_path, "wb") as f:
            f.write(encrypted_data)
            
        # Extract text and index into local RAG memory
        chunks_added = 0
        try:
            extracted_text = DocumentParser.parse_file(content, file.filename)
            # Simple chunking by character length
            chunks = [extracted_text[i:i+1000] for i in range(0, len(extracted_text), 1000)]
            for chunk in chunks:
                if chunk.strip():
                    add_memory(
                        text=chunk,
                        metadata={"source": file.filename, "type": "document", "category": category}
                    )
                    chunks_added += 1
        except Exception as parse_error:
            print(f"Skipping indexing for {file.filename} due to parse error: {parse_error}")
            
        return {
            "status": "success",
            "message": f"File encrypted and stored. Indexed {chunks_added} memory chunks."
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

