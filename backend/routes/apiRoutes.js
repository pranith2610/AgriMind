const express = require('express');
const multer = require('multer');
const router = express.Router();
const predictionController = require('../controllers/predictionController');
const weatherController = require('../controllers/weatherController');
const recommendationController = require('../controllers/recommendationController');

// Setup multer for image upload
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// 1 & 2. Predict Disease (includes image upload)
router.post('/predict/disease', upload.single('image'), predictionController.predictDisease);

// 3. Predict Yield
router.post('/predict/yield', predictionController.predictYield);

// 4. Predict Pest Risk
router.post('/predict/pest', predictionController.predictPest);

// 5. Get Weather Data
router.get('/weather', weatherController.getWeather);

// 6. Get Recommendations
router.post('/recommendations', recommendationController.getRecommendations);

module.exports = router;
