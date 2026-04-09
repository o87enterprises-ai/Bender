const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  isAnonymous: { type: Boolean, default: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: false } // [lng, lat]
  },
  profile: {
    displayName: String,
    bio: String,
    age: Number,
    interests: [String],
    disclosure: {
      homelessness: { type: Boolean, default: false },
      unemployment: { type: Boolean, default: false },
      disability: { type: Boolean, default: false },
      mentalHealth: { type: Boolean, default: false },
      substanceUse: { type: Boolean, default: false }
    },
    lookingFor: { type: String, enum: ['friendship', 'dating', 'support', 'any'] }
  },
  preferences: {
    maxDistanceKm: { type: Number, default: 10 },
    ageRange: { min: Number, max: Number },
    sameInterestsOnly: { type: Boolean, default: false }
  },
  createdAt: { type: Date, default: Date.now }
});

userSchema.index({ location: '2dsphere' });
module.exports = mongoose.model('User', userSchema);
