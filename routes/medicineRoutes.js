import express from "express";
import { createMedicine, getMedicines } from "../controllers/MedicineController.js";;

const router = express.Router();

router.post("/", createMedicine);
router.get("/", getMedicines);

export default router;