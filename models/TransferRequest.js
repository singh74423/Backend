import mongoose from "mongoose";

const transferRequestSchema = new mongoose.Schema(
{
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },

  batch: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch",
    required: true
  },

  quantity: {
    type: Number,
    required: true
  },

  fromHospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true
  },

  toHospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true
  },

  status: {
    type: String,
    enum: [
      "PENDING",
      "APPROVED",
      "REJECTED",
      "DISPATCHED",
      "RECEIVED"
    ],
    default: "PENDING"
  },

  requestedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  dispatchDate: Date,

  receivedDate: Date,

  remarks: String

},
{ timestamps: true }
);

export default mongoose.model("TransferRequest", transferRequestSchema);