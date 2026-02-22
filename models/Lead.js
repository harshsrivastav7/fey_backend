import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  organization: String,
  interest: String,
  status: {
    type: String,
    default: "New"
  }
}, { timestamps: true });

export default mongoose.model("Lead", leadSchema);