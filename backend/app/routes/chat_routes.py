from fastapi import APIRouter
from pydantic import BaseModel
from google import genai
from dotenv import load_dotenv
import os

# Load .env
load_dotenv()

# Gemini client
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

# Router
router = APIRouter()

# Request schema
class ChatRequest(BaseModel):
    message: str

# Chat endpoint
@router.post("/chat")
async def chat(data: ChatRequest):

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=data.message
        )

        return {
            "reply": response.text
        }

    except Exception as e:

        print(e)

        return {
            "reply": "AI service unavailable"
        }