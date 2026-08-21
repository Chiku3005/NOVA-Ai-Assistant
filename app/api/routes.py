from fastapi import APIRouter
from app.models.chat import ChatRequest
from app.services.llm_service import generate_response

router = APIRouter()


@router.get("/")
def home():
    return {"message": "Welcome to NOVA 🚀"}


@router.get("/hello")
def hello():
    return {"message": "Hello Chiku! Welcome to NOVA 🚀"}


@router.post("/chat")
def chat(request: ChatRequest):

    reply = generate_response(request.message)

    return {
        "user_message": request.message,
        "nova_reply": reply
    }