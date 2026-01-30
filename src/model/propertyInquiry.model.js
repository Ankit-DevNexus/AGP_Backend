import mongoose from "mongoose";

const propertyInquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },

    place: {
      type: String,
      required: true,
      trim: true,
    },

    purpose: {
      type: String,
      enum: ["residential", "commercial"],
      required: true,
    },

    area: {
      type: Number,
      required: true,
      min: 1,
    },

    unit: {
      type: String,
      enum: ["sqft", "sqm", "gaj"],
      required: true,
    },

    floors: {
      type: Number,
      required: true,
      min: 1,
    },

    convertedArea: {
      type: Number,
      required: true,
    },

    convertedUnit: {
      type: String,
      enum: ["sqft", "sqm", "gaj"],
      required: true,
    },
  },
  { timestamps: true },
);

const PropertyInquiry = mongoose.model(
  "PropertyInquiry",
  propertyInquirySchema,
);

export default PropertyInquiry;
