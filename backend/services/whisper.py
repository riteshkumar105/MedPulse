import os
from groq import Groq
import logging

logger = logging.getLogger(__name__)

def transcribe_audio(file_path: str, is_hindi: bool = False) -> str:
    """
    Transcribes (and translates if Hindi) using Groq's whisper model.
    """
    groq_api_key = os.getenv("GROQ_API_KEY")
    if not groq_api_key:
        logger.warning("GROQ_API_KEY not found. Using fallback mock text.")
        return "Mock transcription. No API key provided."

    client = Groq(api_key=groq_api_key)
    try:
        with open(file_path, "rb") as audio_file:
            if is_hindi:
                translation = client.audio.translations.create(
                    file=(file_path, audio_file.read()),
                    model="whisper-large-v3",
                    response_format="json"
                )
                return translation.text
            else:
                transcription = client.audio.transcriptions.create(
                    file=(file_path, audio_file.read()),
                    model="whisper-large-v3",
                    response_format="json"
                )
                return transcription.text
    except Exception as e:
        logger.error(f"Groq Whisper Error: {e}")
        return "Audio transcription failed."
