import express from "express";

const app = express();

//routes import
import router from "./routes/user.route.js";

//routes declaration
app.use(express.json()); // middleware to parse JSON bodies
app.use("/api/users", router);

// example route: http://localhost:4000/api/users/register

export default app; // create an export for the app to be used in other files (e.g. for testing)
