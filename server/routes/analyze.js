const express = require('express');
const router = express.Router();
const Prediction = require('../models/Prediction');
const { analyzeProduct } = require('../engine/aiEngine');

// POST /api/analyze
router.post('/', async (req, res, next) => {
  try {
    const { productName, category, targetMarket, price, description } = req.body;

    // Validation
    if (!productName || !category || !targetMarket || price === undefined) {
      return res.status(400).json({ error: 'Missing required fields: productName, category, targetMarket, price' });
    }
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ error: 'Price must be a non-negative number' });
    }

    const product = { productName: productName.trim(), category, targetMarket, price, description };

    // Run AI engine
    const result = await analyzeProduct(product);

    // Save to MongoDB
    const prediction = await Prediction.create({
      ...product,
      ...result,
    });

    res.status(201).json({
      success: true,
      data: prediction,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
