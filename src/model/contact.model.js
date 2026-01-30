import { Schema, model } from "mongoose";

const contact_schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    propertyId: {
      type: Schema.Types.ObjectId,
      ref: "PropertyEstimate",
    },
  },
  { timestamps: true },
);

export const Contact = model("agpcontact", contact_schema);
