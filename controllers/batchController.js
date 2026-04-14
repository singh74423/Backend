import Batch from "../models/Batch.js";

// Create batch
export const createBatch = async (req, res) => {
  try {

    const batch = await Batch.create(req.body);

    res.status(201).json(batch);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


// Get all batches
export const getBatches = async (req, res) => {
  try {

    const batches = await Batch.find()
      .populate("medicine")
      .populate("stateId")
      .populate("districtId")
      .populate("hospitalId");

    res.json(batches);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};