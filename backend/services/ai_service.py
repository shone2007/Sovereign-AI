import requests
from core.config import settings

def generate_local_response(prompt: str, system_prompt: str = "You are Personal Sovereign AI, a privacy-focused assistant.") -> str:
    url = f"{settings.OLLAMA_BASE_URL}/api/generate"
    payload = {
        "model": settings.OLLAMA_MODEL,
        "prompt": prompt,
        "system": system_prompt,
        "stream": False
    }
    
    try:
        response = requests.post(url, json=payload, timeout=60)
        if response.status_code == 200:
            data = response.json()
            return data.get("response", "")
        else:
            return f"Error from AI engine: {response.status_code}"
    except requests.exceptions.RequestException as e:
        print(f"Ollama API Error: {e}")
        # Return fallback for testing if ollama isn't running
        return "I am unable to reach the local AI engine. Please ensure Ollama is running locally."
