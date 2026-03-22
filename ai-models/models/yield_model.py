import random

def predict_crop_yield(rainfall, temperature, soil_type, crop):
    """
    In a real scenario, this uses joblib.load('random_forest_yield.pkl')
    model.predict([[rainfall, temperature, soil_encoded, crop_encoded]])
    """
    # Simple logic simulation
    base_yield = 3000 if crop.lower() == "wheat" else 4500
    adjustment = (rainfall * 0.5) - (abs(temperature - 25) * 50)
    
    predicted_yield = base_yield + adjustment
    # Add random noise
    predicted_yield += random.uniform(-200, 200)
    
    return {
        "predicted_yield_kg_per_ha": max(0, round(predicted_yield, 2)),
        "crop": crop
    }
