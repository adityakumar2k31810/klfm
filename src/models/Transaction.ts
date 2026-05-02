// src/models/Transaction.ts
import mongoose, { Schema, model, models, Types } from "mongoose";

interface ITransaction {
  studentName: string;
  amount: number;
  paymentProof: string;
  paymentDate: Date;
  status: "pending" | "accepted" | "rejected";
  createdBy: Types.ObjectId;
}

const transactionSchema = new Schema<ITransaction>(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentProof: {  // image url
      type: String,
      default: "", // optional field
    },

    paymentDate: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "Manager",
      required: true,
    },
  },
  { timestamps: true }
);

// 🔥 Indexing (important for scaling)
transactionSchema.index({ status: 1 });
transactionSchema.index({ createdBy: 1 });
transactionSchema.index({ paymentDate: -1 });
transactionSchema.index({ createdAt: -1 });

const Transaction =
  models.Transaction || model<ITransaction>("Transaction", transactionSchema);

export default Transaction;