import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import connectDB from "./database/index.js";
import { app } from "./app.js";
import mongoose from "mongoose";

// connectDB()
//   .then(() => {
//     app.listen(process.env.PORT || 8000, () => {
//       console.log(`\n Server is runinig at PORT ${process.env.PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.log("MongoDB Connection Faild", error);
//   });

let isConnected = false;

async function connectToMongoDB() {
  try {
    (await mongoose.connect(process.env.MONGODB_URI),
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
    isConnected = true;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("MongoDB Connection Faild", error);
  }
}

// do not use app.liten() in vercel
module.exports = app;
