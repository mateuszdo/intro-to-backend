import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minLength: 1,
      maxLength: 500,
    },
    age: {
      type: Number,
      required: true,
      min: 1,
      max: 150,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Post", postSchema, "posts");
