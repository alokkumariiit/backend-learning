import express from "express";
import mongoose from "mongoose";
import User from "./models/user.model.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRouter from "./routes/user.routes.js";
dotenv.config();
const port = process.env.PORT || 3000;
const app = express();
app.use(express.json());

app.use("/",userRouter);

app.listen(port, () => {
  connectDB();
  console.log(`Server is running on port ${port}`);
});
