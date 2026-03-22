const axios = require('axios');
const FormData = require('form-data');

const PYTHON_API = process.env.PYTHON_API_URL || 'http://localhost:8000';

exports.predictDisease = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload an image file.' });
        }
        
        const form = new FormData();
        form.append('file', req.file.buffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype,
        });

        // Call Python AI
        const pythonRes = await axios.post(`${PYTHON_API}/predict/disease`, form, {
            headers: { ...form.getHeaders() }
        });

        res.status(200).json(pythonRes.data);
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            return res.status(503).json({ error: "AI Service is unavailable. Make sure Python is running at port 8000."});
        }
        next(error);
    }
};

exports.predictYield = async (req, res, next) => {
    try {
        const { rainfall, temperature, soilType, crop } = req.body;
        
        if (!rainfall || !temperature || !crop) {
            return res.status(400).json({ error: 'Missing required parameters for yield prediction.' });
        }
        
        // Call Python AI
        const pythonRes = await axios.post(`${PYTHON_API}/predict/yield`, {
            rainfall: parseFloat(rainfall),
            temperature: parseFloat(temperature),
            soilType,
            crop
        });

        res.status(200).json(pythonRes.data);
    } catch (error) {
        next(error);
    }
};

exports.predictPest = async (req, res, next) => {
    try {
        const { location, temperature, humidity } = req.body;
        
        const pythonRes = await axios.post(`${PYTHON_API}/predict/pest`, {
            temperature: parseFloat(temperature),
            humidity: parseFloat(humidity),
            location: location || "Unknown"
        });

        res.status(200).json(pythonRes.data);
    } catch (error) {
        next(error);
    }
};
