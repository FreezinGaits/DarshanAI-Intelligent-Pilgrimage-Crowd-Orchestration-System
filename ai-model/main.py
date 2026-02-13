# ai-model/main.py - FIXED VERSION
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import uvicorn
from model import predictor
from typing import Optional

app = FastAPI(
    title="Temple Crowd Prediction API",
    description="AI API for predicting temple visitor crowds",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    temple_name: str
    date: Optional[str] = None
    include_festivals: bool = True

class PredictionResponse(BaseModel):
    temple_name: str
    date: Optional[str] = None
    predicted_visitors: int
    risk_level: str
    recommendations: list[str]
    festival: Optional[str] = None
    occupancy_rate: float
    capacity: int
    confidence_score: float

@app.get("/")
async def root():
    return {
        "message": "Temple Crowd Prediction API", 
        "version": "1.0.0",
        "model_status": "loaded" if predictor.model else "fallback"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": predictor.model is not None,  # FIXED: predictor.model
        "timestamp": datetime.now().isoformat()
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_crowd(request: PredictionRequest):
    try:
        result = predictor.predict_visitors(
            request.temple_name,
            request.date,
            request.include_festivals
        )
        
        if 'error' in result:
            raise HTTPException(status_code=400, detail=result['error'])
        
        return PredictionResponse(**result)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.get("/temples")
async def get_supported_temples():
    temples = list(predictor.temple_capacities.keys())
    return {"temples": temples, "count": len(temples)}

def start_server():
    print("🚀 Starting Temple Crowd Prediction API...")
    print("📊 Model status:", "Loaded" if predictor.model else "Fallback mode")  # FIXED: predictor.model
    print("🌐 Server will run on: http://localhost:8001")
    print("📋 Available endpoints:")
    print("   - GET  /health")
    print("   - POST /predict") 
    print("   - GET  /temples")
    print("\nPress Ctrl+C to stop the server")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8001,
        log_level="info"
    )

if __name__ == "__main__":
    start_server()