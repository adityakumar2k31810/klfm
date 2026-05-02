// src/models/Manager.ts
import mongoose, { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";

interface IManager {
  name: string;
  password: string;
  isActive: boolean;
}

const managerSchema = new Schema<IManager>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false, // 🔥 prevents accidental leaks
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// 🔐 Hash password before saving
managerSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

const Manager = models.Manager || model<IManager>("Manager", managerSchema);

export default Manager;