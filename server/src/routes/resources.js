const express = require('express');
const Resource = require('../models/Resource');
const router = express.Router();

router.get('/nearby', async (req, res) => {
  const { lng, lat, maxDistance = 5000 } = req.query;
  try {
    const resources = await Resource.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(maxDistance)
        }
      }
    });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
