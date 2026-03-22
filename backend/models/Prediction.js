const mongoose = require('mongoose');

const PredictionSchema = new mongoose.Schema({
    userId: { type: String, default: 'anonymous' },
    type: { type: String, enum: ['Disease', 'Yield', 'Pest'], required: true },
    inputParams: { type: Object },
    results: { type: Object },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prediction', PredictionSchema);
