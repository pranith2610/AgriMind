exports.getRecommendations = async (req, res, next) => {
    try {
        const { crop, disease, is_healthy, yieldPred, pestRisk, weather_temp, weather_rain } = req.body;

        const recs = [];

        // 1. Disease factor
        if (disease && !is_healthy) {
            recs.push(`Alert: ${disease} detected. Apply recommended fungicide/treatment immediately.`);
            recs.push('Isolate affected plants if possible and monitor surrounding crops.');
        } else if (is_healthy) {
            recs.push('Crops appear healthy. Maintain current nutrient schedules.');
        }

        // 2. Weather & Yield Factor
        if (weather_rain && weather_rain > 10) {
            recs.push(`Heavy rain expected soon (${weather_rain}mm). Pause artificial irrigation to save costs.`);
        } else if (weather_rain !== undefined && weather_rain < 2) {
            recs.push('Dry conditions expected. Schedule irrigation early morning to minimize evaporation.');
        }

        // 3. Pest Factor
        if (pestRisk === "High") {
            recs.push('CRITICAL: High pest risk detected. Prepare bio-pesticides or chemical deterrents like Neem oil.');
        } else if (pestRisk === "Moderate") {
            recs.push('Monitor leaves for early signs of spider mites or thrips.');
        }

        res.status(200).json({
            final_recommendation: `Action plan generated based on ${crop || 'your crop'} profile.`,
            actions_to_take: recs,
            confidence_level: "High",
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
};
