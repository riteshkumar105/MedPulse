import requests

def get_drug_side_effects(drug_name: str) -> list:
    url = f"https://api.fda.gov/drug/event.json?search=patient.drug.medicinalproduct:{drug_name}&limit=1"
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            data = response.json()
            if "results" in data and len(data["results"]) > 0:
                reactions = data["results"][0].get("patient", {}).get("reaction", [])
                return [r.get("reactionmeddrapt", "").lower() for r in reactions if r.get("reactionmeddrapt")]
    except Exception as e:
        pass
    return []

def get_indian_drug_side_effects(drug_name: str) -> list:
    """Mock index of common side effects specifically contextualized for Indian generics."""
    db = {
        "paracetamol": ["nausea", "stomach pain", "loss of appetite", "headache"],
        "azithromycin": ["diarrhea", "nausea", "vomiting", "abdominal pain"],
        "amoxicillin": ["nausea", "vomiting", "diarrhea", "rash"],
        "metformin": ["nausea", "vomiting", "stomach upset", "weakness"],
        "pantoprazole": ["headache", "diarrhea", "stomach pain", "gas"],
        "amlodipine": ["swelling", "fatigue", "palpitations", "dizziness"],
        "atorvastatin": ["joint pain", "diarrhea", "muscle pain", "nausea"],
        "lisinopril": ["cough", "dizziness", "headache", "fatigue"]
    }
    return db.get(drug_name.lower(), [])
