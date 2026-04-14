import express from "express";
import { createBatch, getBatches } from "../controllers/batchController.js";

const router = express.Router();

router.post("/", createBatch);
router.get("/", getBatches);

export default router;