
import Train from "../models/Train.js";

// GET ALL TRAINS
export const getAllTrains = async (req, res) => {
  try {
    const trains = await Train.find({ isActive: true });

    res.status(200).json({
      count: trains.length,
      trains
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch trains",
      error: error.message
    });
  }
};

// SEARCH TRAINS
export const searchTrains = async (req, res) => {
  try {
    const { source, destination } = req.query;

    if (!source || !destination) {
      return res.status(400).json({
        message: "Source and destination are required"
      });
    }

    const trains = await Train.find({
      source: { $regex: source.trim(), $options: "i" },
      destination: { $regex: destination.trim(), $options: "i" },
      isActive: true
    });

    res.status(200).json({
      count: trains.length,
      trains
    });
  } catch (error) {
    res.status(500).json({
      message: "Train search failed",
      error: error.message
    });
  }
};

// GET TRAIN BY ID
export const getTrainById = async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);

    if (!train || !train.isActive) {
      return res.status(404).json({
        message: "Train not found"
      });
    }

    res.status(200).json(train);
  } catch (error) {
    res.status(400).json({
      message: "Invalid train ID",
      error: error.message
    });
  }
};

// ADD NEW TRAIN
export const addTrain = async (req, res) => {
  try {
    const train = await Train.create(req.body);

    res.status(201).json({
      message: "Train added successfully",
      train
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add train",
      error: error.message
    });
  }
};

// UPDATE TRAIN
export const updateTrain = async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!train) {
      return res.status(404).json({
        message: "Train not found"
      });
    }

    res.status(200).json({
      message: "Train updated successfully",
      train
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update train",
      error: error.message
    });
  }
};

// DELETE TRAIN (SOFT DELETE)
export const deleteTrain = async (req, res) => {
  try {
    const train = await Train.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!train) {
      return res.status(404).json({
        message: "Train not found"
      });
    }

    res.status(200).json({
      message: "Train deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete train",
      error: error.message
    });
  }
};
