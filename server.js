import express from "express";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors"
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: [
      "https://yaar-adarsh.vercel.app",
      "https://mail-backend-red.vercel.app",
      "http://localhost:3000",
      "https://adarsh-sahu.vercel.app/"
    ],
    credentials: true,
  })
);
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/", userRoutes);


app.listen(port, () => {
  console.log(`API running at ${port}`);
});