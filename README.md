# Personal Sovereign AI

**100% Local. 100% Encrypted. 100% Yours.**

Personal Sovereign AI is a privacy-first, local-only AI assistant and personal data vault designed for complete user autonomy. It runs entirely on your own hardware, using small language models (SLMs) and local vector databases to process your information without ever sending a single byte to the cloud.

## Features

- **Local LLM Integration:** Communicates with local Ollama models (e.g., LLaMA 3, Phi-3).
- **Personal Vault:** Encrypted storage for Health metrics and Financial data.
- **Semantic Memory:** Built-in ChromaDB for RAG (Retrieval-Augmented Generation), allowing the AI to recall your personal notes safely.
- **Zero-Knowledge Architecture:** Data is symmetrically encrypted using `cryptography.fernet` at rest. The AI only has context when queried locally.
- **Modern Dashboard:** React + TailwindCSS providing a clean, futuristic, "encrypted-vault" aesthetic.

## Architecture Diagram

```mermaid
graph TD
    subgraph Frontend [React / Vite / Tailwind UI]
        ChatUI[Chat Assistant]
        DashboardUI[Health / Finance Dash]
        NotesUI[Vector Memory Input]
    end

    subgraph Backend [FastAPI / Python]
        Security[Encryption Layer - Fernet]
        StorageService[JSON Local Storage]
        RAG[RAG Service - ChromaDB]
        AI[AI Service - Ollama Wrapper]
    end

    subgraph Local Hardware [100% Offline]
        EncryptedJSON[(Encrypted Data Vault)]
        VectorDB[(Local Vector DB)]
        Ollama((Local LLM - LLaMA/Phi))
    end

    ChatUI <-->|REST API| Backend
    DashboardUI <-->|REST API| Backend
    NotesUI <-->|REST API| Backend

    StorageService <-->|Symmetric Enc/Dec| EncryptedJSON
    RAG <-->|Embedding & Metadata| VectorDB
    AI <-->|Prompt + Context| Ollama
```

## Setup Instructions

### Prerequisites
1. **Python 3.10+** (For the FastAPI Backend)
2. **Node.js 18+** (For the React Frontend)
3. **Ollama** installed locally (For the AI engine)

### 1. Setup the AI Engine (Ollama)
Ensure Ollama is running and download a small model:
```bash
ollama run llama3
```
*(Leave Ollama running in the background).*

### 2. Setup Backend (FastAPI)
Open a new terminal in the root directory:
```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\Activate.ps1
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Setup Frontend (React/Vite)
Open a third terminal in the root directory:
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to access your Personal Sovereign AI.

## How the System Protects Privacy

- **Offline by Default:** The architecture does not contain a single call to OpenAI, Anthropic, or any third-party SDK. If you turn off your Wi-Fi, the app continues to function flawlessly to prove no data is extracted.
- **Encrypted at Rest:** Any explicit data added (health stats, finances) is encrypted via AES (via Fernet) before it touches the disk inside the `backend/storage/` folder.
- **Local Embeddings:** Text memories sent to the Agent are embedded locally using Chroma's `all-MiniLM-L6-v2` embedding model instead of OpenAI's embedding API.
- **Encrypted Metadata in Vector DB:** When saving text to semantic memory, the raw text is encrypted and stored as vector metadata, mapped to its dense vector representation.

## Hackathon Demo Scenario

1. **The Hook:** Start the demo with a disabled internet connection. Show the audience Wi-Fi is OFF.
2. **The Problem:** Explain how standard AI tools harvest every personal secret you feed them to train future models.
3. **The Solution:** Open the beautiful dark-mode dashboard. Demonstrate the "100% Local Processing" badge.
4. **Data Entry:** Go to the **Notes** section. Type a deeply personal simulated fact: *"I am highly allergic to specific statin medications."* Click Save and note the blazing fast local encryption.
5. **The Magic (RAG):** Go to the **Chat** section. Ask: *"What medications should I avoid?"* Watch as the local LLaMA model references your encrypted ChromaDB memory to answer instantly, citing the memory source cleanly in the UI.
6. **The Vault:** Navigate to the **Dashboard** and input a mock $5,000 expense for a medical bill.
7. **The Proof:** Open the `backend/storage/encrypted_data.json` file in VSCode to show the judges it's completely unreadable ciphertext.

---
*Built for the Hacker:* Own your compute. Own your data. Own your mind.
