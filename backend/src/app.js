import express from "express";
import cors from "cors";

const app = express();

//routes import
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

//routes declaration
app.use(cors());
app.use(express.json()); // middleware to parse JSON bodies
app.use("/api/users", userRouter);
app.use("/api/posts", postRouter);

// example route: http://localhost:4000/api/users/register

export default app; // create an export for the app to be used in other files (e.g. for testing)
