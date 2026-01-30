import mongoose from "mongoose";

const propertyEstimateSchema = new mongoose.Schema(
  {
    registered: {
      type: Boolean,
      required: true,
    },

    timeline: {
      type: String,
      enum: ["< 3 Months", "3 - 6 Months", "6+ Months"],
      required: true,
    },

    area: {
      type: String,

      required: true,
      min: 1,
    },

    unit: {
      type: String,
      enum: ["gaj", "sqft", "sqm"],
      required: true,
    },

    floors: {
      type: String,

      required: true,
      min: 1,
    },

    convertedArea: {
      type: String,

      required: true,
      min: 1,
    },

    convertedUnit: {
      type: String,
      default: "sq.ft",
    },
  },
  {
    timestamps: true,
  },
);

const PropertyEstimate = mongoose.model(
  "PropertyEstimate",
  propertyEstimateSchema,
);

export default PropertyEstimate;
