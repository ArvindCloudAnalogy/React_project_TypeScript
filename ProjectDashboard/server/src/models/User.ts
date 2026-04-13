import mongoose from "mongoose";
import type { StoredUser } from "../types.js";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export const UserModel = mongoose.model("User", userSchema);

export function userDocToStored(doc: {
  _id: mongoose.Types.ObjectId;
  email: string;
  name: string;
  passwordHash: string;
}): StoredUser {
  return {
    id: doc._id.toString(),
    email: doc.email,
    name: doc.name,
    passwordHash: doc.passwordHash,
  };
}
