import express from "express";
import dotenv from "dotenv";
import router from "./routes/propertyEstate.routes.js";
import cors from "cors";

dotenv.config();
import connectDB from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("API running...");
});

app.use("/api", router);

// connect database
connectDB()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });
