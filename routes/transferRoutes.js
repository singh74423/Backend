import express from "express";
import {
  createTransferRequest,
  approveTransfer,
  getTransferRequests
} from "../controllers/transferController.js";

const router = express.Router();

router.post("/", createTransferRequest);

router.put("/approve/:id", approveTransfer);

router.get("/", getTransferRequests);

export default router;