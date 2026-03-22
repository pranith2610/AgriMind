import random

def predict_pest_risk(temperature, humidity, location):
    """
    In a real scenario, uses historical time-series data or XGBoost
    based on weather indices.
    """
    risk_score = (temperature / 40.0) * 0.4 + (humidity / 100.0) * 0.6
    
    if risk_score > 0.7:
        risk_level = "High"
        pests = ["Aphids", "Whiteflies", "Locusts"]
    elif risk_score > 0.4:
        risk_level = "Moderate"
        pests = ["Spider Mites", "Thrips"]
    else:
        risk_level = "Low"
        pests = ["None likely"]
        
    # Return 1 or 2 pests randomly if high/moderate
    selected_pests = random.sample(pests, min(2, len(pests))) if risk_level != "Low" else []
    
    return {
        "pest_risk": risk_level,
        "likely_pests": selected_pests,
        "risk_score": round(risk_score, 2)
    }
