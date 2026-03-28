from fastapi import APIRouter
from services.openfda import get_drug_side_effects, get_indian_drug_side_effects
from datetime import datetime
from models import get_recent_checkins, get_patient_medications

router = APIRouter(prefix="/api/correlate", tags=["correlate"])

@router.get("/today")
async def correlate_today():
    try:
        checkins = get_recent_checkins(days=1)
        if not checkins:
            return {"correlations": []}
        
        latest_checkin = checkins[-1]
        symptoms = [s.name.lower() for s in latest_checkin.symptoms]
        
        medications = get_patient_medications()
        correlations = []
        
        for med in medications:
            try:
                med_name = med.get("name", "").lower()
                start_date_str = med.get("start_date")
                
                high_confidence = False
                if start_date_str:
                    start_date = datetime.fromisoformat(start_date_str)
                    days_since_start = (datetime.utcnow() - start_date).days
                    if days_since_start <= 7:
                        high_confidence = True
                
                side_effects = get_indian_drug_side_effects(med_name)
                if not side_effects:
                    side_effects = get_drug_side_effects(med_name)
                    
                matched_symptoms = [s for s in symptoms if any(se in s or s in se for se in side_effects)]
                
                if matched_symptoms:
                    correlations.append({
                        "medication": med_name,
                        "matched_symptoms": matched_symptoms,
                        "high_confidence": high_confidence,
                        "all_known_side_effects": side_effects
                    })
            except Exception:
                continue
                
        return {"correlations": correlations}
    except Exception as e:
        return {"correlations": [], "error": "An error occurred during correlation"}

@router.get("/trends")
async def get_trends():
    try:
        checkins = get_recent_checkins(days=14)
        trends = {}
        for c in checkins:
            for s in c.symptoms:
                name = s.name.lower()
                if name not in trends:
                    trends[name] = []
                trends[name].append({
                    "timestamp": c.timestamp.isoformat(),
                    "severity": s.severity
                })
        return {"trends": trends}
    except Exception as e:
        return {"trends": {}, "error": "An error occurred fetching trends"}
