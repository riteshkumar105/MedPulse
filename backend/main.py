from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import checkin
from routes import correlate
import uvicorn

app = FastAPI(title="Medical Check-in Application")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(checkin.router)
app.include_router(correlate.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Medical Check-in API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
