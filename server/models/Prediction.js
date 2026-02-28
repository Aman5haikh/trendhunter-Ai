const mongoose = require('mongoose');

const cityDemandSchema = new mongoose.Schema({
  city: { type: String, required: true },
  country: { type: String, required: true },
  demandScore: { type: Number, min: 0, max: 100 },
  growth: { type: String },
}, { _id: false });

const predictionSchema = new mongoose.Schema(
  {
    // Input
    productName: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: [
      'Electronics', 'Fashion', 'Health & Beauty', 'Food & Beverage',
      'Home & Living', 'Sports & Fitness', 'Gaming', 'Automotive',
      'Pet Products', 'Education', 'Finance & Fintech', 'Other'
    ]},
    targetMarket: { type: String, required: true, enum: [
      'Gen Z (18-24)', 'Millennials (25-40)', 'Gen X (41-56)',
      'Boomers (57+)', 'All Ages', 'B2B'
    ]},
    price: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true, maxlength: 500 },

    // Output
    trendScore: { type: Number, min: 0, max: 100 },
    viralProbability: { type: String, enum: ['Low', 'Medium', 'High'] },
    competitionScore: { type: Number, min: 0, max: 100 },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Very High'] },
    suggestedPriceMin: { type: Number },
    suggestedPriceMax: { type: Number },
    topCities: [cityDemandSchema],
    aiInsight: { type: String },         // GPT narrative insight
    engineUsed: { type: String, enum: ['openai', 'rule-based'], default: 'rule-based' },
    processingTime: { type: Number },    // ms
  },
  { timestamps: true }
);

// Index for history queries
predictionSchema.index({ createdAt: -1 });
predictionSchema.index({ category: 1 });
predictionSchema.index({ trendScore: -1 });

module.exports = mongoose.model('Prediction', predictionSchema);
