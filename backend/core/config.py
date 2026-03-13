import os

class Settings:
    PROJECT_NAME: str = "Personal Sovereign AI"
    API_V1_STR: str = "/api/v1"
    
    # Path settings
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    STORAGE_DIR: str = os.path.join(BASE_DIR, "storage")
    CHROMA_DB_DIR: str = os.path.join(STORAGE_DIR, "chromadb")
    ENCRYPTED_DATA_PATH: str = os.path.join(STORAGE_DIR, "encrypted_data.json")

    # Local AI settings
    OLLAMA_BASE_URL: str = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
    OLLAMA_MODEL: str = os.getenv("OLLAMA_MODEL", "llama3") # Default local model

settings = Settings()

# Ensure directories exist
os.makedirs(settings.STORAGE_DIR, exist_ok=True)
os.makedirs(settings.CHROMA_DB_DIR, exist_ok=True)
