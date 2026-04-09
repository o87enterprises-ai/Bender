const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['shelter', 'food', 'healthcare', 'mental health', 'addiction', 'employment', 'legal'], required: true },
  address: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [lng, lat]
  },
  phone: String,
  website: String,
  description: String,
  free: { type: Boolean, default: true },
  reviews: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: Number,
    comment: String,
    date: { type: Date, default: Date.now }
  }]
});

resourceSchema.index({ location: '2dsphere' });
module.exports = mongoose.model('Resource', resourceSchema);
