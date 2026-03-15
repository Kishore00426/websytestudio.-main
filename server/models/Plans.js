import mongoose from "mongoose";

const PlansSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    actualPrice: { type: Number, required: true },
    offerPrice: { type: Number, required: true },
    showOfferPercentage: { type: Boolean, default: false },
    coveragePoints: { type: [String], default: [] },
    page: { type: String },
    startingPrice: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Plans = mongoose.model("Plans", PlansSchema);
