import json
import os
from typing import Dict, Any
from core.config import settings
from core.security import encrypt_data, decrypt_data

def _load_raw_data() -> Dict[str, Any]:
    if not os.path.exists(settings.ENCRYPTED_DATA_PATH):
        return {"health": [], "finance": [], "profile": {}}
    try:
        with open(settings.ENCRYPTED_DATA_PATH, "r") as f:
            encrypted_content = f.read()
            if not encrypted_content:
                return {"health": [], "finance": [], "profile": {}}
            decrypted_json = decrypt_data(encrypted_content)
            return json.loads(decrypted_json)
    except Exception as e:
        print(f"Error loading encrypted data: {e}")
        return {"health": [], "finance": [], "profile": {}}

def _save_raw_data(data: Dict[str, Any]) -> None:
    json_str = json.dumps(data)
    encrypted_str = encrypt_data(json_str)
    with open(settings.ENCRYPTED_DATA_PATH, "w") as f:
        f.write(encrypted_str)

def get_category_data(category: str) -> list:
    data = _load_raw_data()
    return data.get(category, [])

def add_category_data(category: str, item: dict) -> None:
    data = _load_raw_data()
    if category not in data:
        data[category] = []
    data[category].append(item)
    data[category].append(item)
    _save_raw_data(data)

def delete_category_data(category: str, index: int) -> bool:
    data = _load_raw_data()
    if category in data and 0 <= index < len(data[category]):
        data[category].pop(index)
        _save_raw_data(data)
        return True
    return False
