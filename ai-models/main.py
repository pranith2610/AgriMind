from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import random

# Import local models (simulated for now, replacing with actual models as needed)
from models.disease_model import predict_plant_disease
from models.yield_model import predict_crop_yield
from models.pest_model import predict_pest_risk

app = FastAPI(title="Agri-Smart AI API", description="AI Models for Agricultural Decision Support", version="1.0.0")

# Enable CORS for backward compatibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class YieldInput(BaseModel):
    rainfall: float
    temperature: float
    soilType: str
    crop: str

class PestInput(BaseModel):
    temperature: float
    humidity: float
    location: str

@app.post("/predict/disease")
async def get_disease(file: UploadFile = File(...)):
    # Read image contents
    contents = await file.read()
    # Mock inference using the dedicated model logic
    result = predict_plant_disease(contents)
    return result

@app.post("/predict/yield")
async def get_yield(data: YieldInput):
    result = predict_crop_yield(data.rainfall, data.temperature, data.soilType, data.crop)
    return result

@app.post("/predict/pest")
async def get_pest(data: PestInput):
    result = predict_pest_risk(data.temperature, data.humidity, data.location)
    return result

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
