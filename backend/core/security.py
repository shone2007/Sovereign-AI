import os
import base64
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

# For a hackathon, we use a hardcoded dummy password. 
# In a real app, this would be derived from the user's master password input at startup.
DUMMY_PASSWORD = b"my_super_secret_local_password"
SALT = b"local_sovereign_salt_123"

def get_fernet_key() -> bytes:
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=SALT,
        iterations=100000,
    )
    # Derive key and encode to urlsafe base64 for Fernet
    key = base64.urlsafe_b64encode(kdf.derive(DUMMY_PASSWORD))
    return key

_fernet_instance = Fernet(get_fernet_key())

def encrypt_data(data: str) -> str:
    """Encrypts a string and returns the encrypted base64 string"""
    return _fernet_instance.encrypt(data.encode('utf-8')).decode('utf-8')

def decrypt_data(token: str) -> str:
    """Decrypts a base64 string back to original text"""
    return _fernet_instance.decrypt(token.encode('utf-8')).decode('utf-8')
