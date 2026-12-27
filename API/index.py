import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Portfolio Make SMS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MAKE_WEBHOOK_URL = os.getenv("MAKE_WEBHOOK_URL")

class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

@app.get("/")
def read_root():
    return {"status": "API opérationnelle"}

@app.post("/send-sms")
async def send_sms(contact: ContactMessage):
    if not MAKE_WEBHOOK_URL:
        raise HTTPException(status_code=500, detail="URL Webhook Make manquante.")

    payload = {
        "name": contact.name,
        "email": contact.email,
        "message": contact.message
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(MAKE_WEBHOOK_URL, json=payload)
            response.raise_for_status()
            
        return {"status": "succès", "detail": "Transmis à Make"}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur Make : {str(e)}")
