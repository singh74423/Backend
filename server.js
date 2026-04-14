import express from "express";
import dotenv from "dotenv";
import stateRoutes from "./routes/stateRoutes.js";
import connectDB from "./config/db.js";
import districtRoutes from "./routes/districtRoutes.js";
import hospitalRoutes from "./routes/hospitalRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import batchRoutes from "./routes/batchRoutes.js";
import stockRoutes from "./routes/stockRoutes.js";
import transferRoutes from "./routes/transferRoutes.js";


dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World ..............");
});

app.use("/api/transfers", transferRoutes);
app.use("/api/transactions", stockRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/users", userRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/states", stateRoutes);

app.use("/api/districts", districtRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});