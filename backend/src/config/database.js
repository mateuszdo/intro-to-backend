import mongoose from "mongoose";
import { DB_URI } from "./constants.js";

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(`Connected to MongoDB at ${DB_URI}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    // Do not exit the process here; let the caller decide how to handle
    // the failure so we can surface a clearer error and avoid abrupt crashes
    throw error;
  }
};

export default connectDB;
