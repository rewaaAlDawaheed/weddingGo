const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
  },
  provider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  rating: {
    type: Number,
    required: [true, "يرجى إدخال التقييم"],
    min: 1,
    max: 5,
  },
  text: {
    type: String,
    required: [true, "يرجى إدخال نص المراجعة"],
  },
  images: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent user from submitting more than one review per service
ReviewSchema.index({ user: 1, service: 1 }, { unique: true });

// Static method to calculate average rating for a service
ReviewSchema.statics.calculateAverageRating = async function (serviceId) {
  const stats = await this.aggregate([
    { $match: { service: serviceId } },
    {
      $group: {
        _id: "$service",
        averageRating: { $avg: "$rating" },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  // Update the service with the calculated stats
  if (stats.length > 0) {
    await mongoose.model("Service").findByIdAndUpdate(serviceId, {
      averageRating: stats[0].averageRating.toFixed(1),
      numReviews: stats[0].numReviews,
    });
  } else {
    // If no reviews, set default values
    await mongoose.model("Service").findByIdAndUpdate(serviceId, {
      averageRating: 0,
      numReviews: 0,
    });
  }
};

// Call calculateAverageRating after save
ReviewSchema.post("save", function () {
  this.constructor.calculateAverageRating(this.service);
});

// Call calculateAverageRating after findOneAndUpdate
ReviewSchema.post("findOneAndUpdate", async function (doc) {
  await doc.constructor.calculateAverageRating(doc.service);
});

// Call calculateAverageRating after findOneAndDelete
ReviewSchema.post("findOneAndDelete", async function (doc) {
  if (doc) await doc.constructor.calculateAverageRating(doc.service);
});

// Call calculateAverageRating after deleteOne
ReviewSchema.post(
  "deleteOne",
  { document: true, query: false },
  async function () {
    await this.constructor.calculateAverageRating(this.service);
  }
);

module.exports = mongoose.model("Review", ReviewSchema);
