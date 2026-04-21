import express from "express";
import dotenv from "dotenv";
import { DB_URI } from "./config/constants.js";

const app = express();
const PORT = process.env.PORT || 3000;

dotenv.config();

export default app; // create an export for the app to be used in other files (e.g. for testing)
