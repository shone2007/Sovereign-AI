from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.ai_service import generate_local_response
from services.rag_service import search_memory

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    sources: list

class InsightRequest(BaseModel):
    category: str

class InsightResponse(BaseModel):
    insight: str

@router.post("/message", response_model=ChatResponse)
async def chat_interaction(request: ChatRequest):
    # 1. Retrieve relevant local memory
    memories = search_memory(request.message, n_results=3)
    
    # 2. Construct context from memories
    context_str = "\n".join([m["text"] for m in memories]) if memories else "No relevant past memory found."
    
    system_prompt = f"""You are Personal Sovereign AI, a secure, local-first assistant running entirely on the user's device. 
    You have access to their encrypted personal memories to provide personalized help.
    
    Relevant Personal Memory Context:
    {context_str}
    
    Always be helpful, concise, and assure the user their data is safe since you run locally. Do not mention that you cannot verify if you run locally.
    """
    
    # 3. Generate response from local LLM
    try:
        reply = generate_local_response(request.message, system_prompt)
        return ChatResponse(response=reply, sources=memories)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/insights", response_model=InsightResponse)
async def generate_category_insight(request: InsightRequest):
    # Retrieve local memory filtered strictly by category
    memories = search_memory("Important trends, anomalies, or summary statistics.", n_results=5, category=request.category)
    
    if not memories:
        return InsightResponse(insight=f"No {request.category} data found in the local vault. Upload some documents to generate an insight.")
    
    context_str = "\n".join([m["text"] for m in memories])
    
    system_prompt = f"""You are Personal Sovereign AI, generating a high-level private insight. 
    Analyze the following encrypted {request.category} data and return exactly 1-2 concise, professional sentences revealing an interesting insight, trend, or summary. Do not use conversational filler (e.g. "Here is your insight:"). 
    
    Data Context:
    {context_str}
    """
    
    try:
        reply = generate_local_response("Generate a one sentence data insight.", system_prompt)
        return InsightResponse(insight=reply)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
