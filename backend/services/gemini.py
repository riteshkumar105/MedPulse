import os
import json
import time
import logging
import google.generativeai as genai

logger = logging.getLogger(__name__)

def extract_symptoms(text: str) -> list:
    """
    Extracts symptoms from text using Gemini, returning a list of dicts:
    [{ "name": "Headache", "severity": 7, "notes": "Persistent" }]
    """
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        logger.warning("GEMINI_API_KEY not found. Using fallback.")
        return fallback_symptoms(text)

    genai.configure(api_key=api_key)
    # Use standard gemini-1.5-flash
    model = genai.GenerativeModel('gemini-1.5-flash')
    prompt = f"""
    Extract medical symptoms from the following text.
    Return a valid JSON array of objects.
    Each object MUST have:
    - name (string)
    - severity (integer 1-10)
    - notes (string or null)

    If no symptoms are found, return [].
    Do not output markdown formatting like ```json, just pure JSON.

    Text: "{text}"
    """

    retries = 3
    for attempt in range(retries):
        try:
            response = model.generate_content(prompt)
            data_str = response.text.strip()
            
            if data_str.startswith('```json'):
                data_str = data_str[7:]
            if data_str.endswith('```'):
                data_str = data_str[:-3]
            
            return json.loads(data_str.strip())
            
        except Exception as e:
            logger.error(f"Gemini API Error (Attempt {attempt+1}): {e}")
            if hasattr(e, 'code') and e.code == 503:
                time.sleep(2 ** attempt)  # Exponential backoff
            elif "503" in str(e):
                time.sleep(2 ** attempt)
            else:
                break

    logger.warning("All Gemini API attempts failed. Falling back to rule-based extraction.")
    return fallback_symptoms(text)

def fallback_symptoms(text: str) -> list:
    """Simple keyword-based fallback if AI fails."""
    lower_text = text.lower()
    symptoms = []
    
    keywords = ["headache", "pain", "fever", "nausea", "dizziness", "fatigue", "dry mouth"]
    for kw in keywords:
        if kw in lower_text:
            symptoms.append({
                "name": kw.capitalize(),
                "severity": 5,
                "notes": "Detected via fallback"
            })
            
    return symptoms
