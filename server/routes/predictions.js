const express = require('express');
const router = express.Router();
const Prediction = require('../models/Prediction');

// GET /api/predictions — paginated history
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;
    const category = req.query.category;
    const sort = req.query.sort === 'trend' ? { trendScore: -1 } : { createdAt: -1 };

    const filter = category ? { category } : {};
    const [predictions, total] = await Promise.all([
      Prediction.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      Prediction.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: predictions,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/predictions/:id
router.get('/:id', async (req, res, next) => {
  try {
    const prediction = await Prediction.findById(req.params.id).lean();
    if (!prediction) return res.status(404).json({ error: 'Prediction not found' });
    res.json({ success: true, data: prediction });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/predictions/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const prediction = await Prediction.findByIdAndDelete(req.params.id);
    if (!prediction) return res.status(404).json({ error: 'Prediction not found' });
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (err) {
    next(err);
  }
});

// GET /api/predictions/stats/summary
router.get('/stats/summary', async (req, res, next) => {
  try {
    const [total, avgTrend, topCategory] = await Promise.all([
      Prediction.countDocuments(),
      Prediction.aggregate([{ $group: { _id: null, avg: { $avg: '$trendScore' } } }]),
      Prediction.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        totalAnalyses: total,
        avgTrendScore: Math.round(avgTrend[0]?.avg || 0),
        topCategory: topCategory[0]?._id || 'N/A',
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
