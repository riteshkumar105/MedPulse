from fastapi import APIRouter, UploadFile, File, Form
from models import CheckinResult, Symptom, save_checkin, get_recent_checkins
from datetime import datetime
from services.whisper import transcribe_audio
from services.gemini import extract_symptoms
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/checkin", tags=["checkin"])

@router.post("/voice", response_model=CheckinResult)
async def checkin_voice(file: UploadFile = File(...)):
    transcript_text = ""
    symptoms = []
    file_path = f"/tmp/{file.filename}"
    
    try:
        with open(file_path, "wb") as f:
            f.write(await file.read())
            
        transcript_text = transcribe_audio(file_path, is_hindi=True) # Assuming Hindi translation capable
        
        symptoms_data = extract_symptoms(transcript_text)
        symptoms = [Symptom(**s) for s in symptoms_data]
            
    except Exception as e:
        logger.error(f"Voice checkin failed: {e}")
        transcript_text = transcript_text or "Failed to process audio."
    finally:
        if os.path.exists(file_path):
            try:
                os.remove(file_path)
            except Exception:
                pass
            
    result = CheckinResult(
        transcript=transcript_text,
        symptoms=symptoms,
        timestamp=datetime.utcnow()
    )
    save_checkin(result)
    return result

@router.post("/text", response_model=CheckinResult)
async def checkin_text(text: str = Form(...)):
    symptoms = []
    try:
        symptoms_data = extract_symptoms(text)
        symptoms = [Symptom(**s) for s in symptoms_data]
    except Exception as e:
        logger.error(f"Text checkin failed: {e}")

    result = CheckinResult(
        transcript=text,
        symptoms=symptoms,
        timestamp=datetime.utcnow(),
        raw_text=text
    )
    save_checkin(result)
    return result

@router.get("/history")
async def get_history():
    try:
        history = get_recent_checkins(days=14)
        return {"history": history}
    except Exception:
        return {"history": []}
