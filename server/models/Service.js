const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'يرجى إدخال عنوان الخدمة']
  },
  description: {
    type: String,
    required: [true, 'يرجى إدخال وصف الخدمة']
  },
  type: {
    type: String,
    required: [true, 'يرجى اختيار نوع الخدمة'],
    enum: ['hallBooking', 'photographyVideo', 'musicProcession', 'decoration', 'eventOrganization', 'weddingFavors']
  },
  location: {
    type: String,
    required: function() {
      return this.type === 'hallBooking';
    }
  },
  price: {
    type: String,
    required: [true, 'يرجى إدخال سعر الخدمة']
  },
  images: [{
    type: String,
    required: [true, 'يرجى إضافة صور للخدمة']
  }],
  averageRating: {
    type: Number,
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', ServiceSchema);