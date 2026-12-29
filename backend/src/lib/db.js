const mongoose = require("mongoose");

const DB = process.env.MONGODB_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(DB);
    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.log(`MongoDB connection error: ${err}`);
  }
};

module.exports = connectDB;
