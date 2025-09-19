import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: String,

    email: {
      type: String,
      required: true,
      unique: true,
    },
    jobTitle: String,

    gender: String,
    password: String,
  },
  { timestamps: true }
);
//model
export const User = mongoose.model("user", userSchema);
