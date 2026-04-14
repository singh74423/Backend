import District from "../models/District.js";

export const createDistrict = async (req, res) => {
  try {

    const district = await District.create(req.body);

    res.status(201).json(district);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getDistricts = async (req, res) => {
  try {

    const districts = await District.find().populate("stateId");

    res.json(districts);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};