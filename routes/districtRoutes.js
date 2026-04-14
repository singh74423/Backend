import express from "express";
import { createDistrict, getDistricts } from "../controllers/districtController.js";

const router = express.Router();

router.post("/", createDistrict);
router.get("/", getDistricts);

export default router;