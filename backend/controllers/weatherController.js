const axios = require('axios');

exports.getWeather = async (req, res, next) => {
    try {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({ error: 'Latitude and Longitude are required.' });
        }

        // STEP 7: Real Weather API Call Using Open-Meteo (Free, No Key Needed)
        const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code&timezone=auto`;

        const weatherRes = await axios.get(meteoUrl);
        const cw = weatherRes.data.current;

        const result = {
            temp: cw.temperature_2m,
            humidity: cw.relative_humidity_2m,
            rainfall: cw.precipitation,
            description: mapWeatherCode(cw.weather_code)
        };

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

// Simple weather code mapper (WMO standard)
function mapWeatherCode(code) {
    if (code === 0) return "Clear Sky";
    if (code >= 1 && code <= 3) return "Partly Cloudy";
    if (code >= 45 && code <= 48) return "Foggy";
    if (code >= 51 && code <= 67) return "Rainy";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 95) return "Thunderstorms";
    return "Unknown/Variable";
}
