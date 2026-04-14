import TransferRequest from "../models/TransferRequest.js";


// Create request
export const createTransferRequest = async (req, res) => {
  try {

    const request = await TransferRequest.create(req.body);

    res.status(201).json(request);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


// Approve request
export const approveTransfer = async (req, res) => {
  try {

    const request = await TransferRequest.findById(req.params.id);

    request.status = "APPROVED";

    await request.save();

    res.json(request);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};


// Get all requests
export const getTransferRequests = async (req, res) => {
  try {

    const requests = await TransferRequest.find()
      .populate("medicine")
      .populate("batch")
      .populate("fromHospital")
      .populate("toHospital");

    res.json(requests);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};