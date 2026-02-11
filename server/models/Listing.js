const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  addedBy: {
    type: String,
    required: true,
    trim: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  },
  title: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  votes: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for faster queries
listingSchema.index({ addedAt: -1 });
listingSchema.index({ votes: -1 });

module.exports = mongoose.model('Listing', listingSchema);

