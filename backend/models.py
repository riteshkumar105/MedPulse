from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime

class Symptom(BaseModel):
    name: str
    severity: int  # 1-10
    notes: Optional[str] = None

class CheckinResult(BaseModel):
    transcript: str
    symptoms: List[Symptom]
    timestamp: datetime
    raw_text: Optional[str] = None

# Mock In-memory store
CHECKINS_DB: List[CheckinResult] = []

MEDICATIONS_DB: List[Dict] = [
    {
        "id": "1",
        "name": "Atorvastatin",
        "start_date": "2023-10-01T00:00:00Z",
        "dosage": "40mg",
        "frequency": "daily"
    },
    {
        "id": "2",
        "name": "Amlodipine",
        "start_date": "2023-11-15T00:00:00Z",
        "dosage": "5mg",
        "frequency": "daily"
    },
    {
        "id": "3",
        "name": "Lisinopril",
        "start_date": "2023-10-10T00:00:00Z",
        "dosage": "10mg",
        "frequency": "daily"
    }
]

def save_checkin(checkin: CheckinResult):
    CHECKINS_DB.append(checkin)

def get_recent_checkins(days: int = 14) -> List[CheckinResult]:
    return CHECKINS_DB[-50:]

def get_patient_medications() -> List[Dict]:
    return MEDICATIONS_DB

