const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// Database Connection
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/students");
    console.log("Mongodb is connected");
  } catch (error) {
    console.log("mongodb connection error", error);
  }
};
connectDB();

// Schema
const userSchema = mongoose.Schema({
  name: String,
  age: Number,
  email: String,
});

// Model
const userModel = mongoose.model("users", userSchema);

// POST Method
app.post("/login", async (req, res) => {
  try {
    const { name, age, email } = req.body;

    const newUser = new userModel({
      name,
      age,
      email,
    });

    await newUser.save();

    res.json({
      msg: "User Login",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Post Method Create Data In Bulk
app.post("/create-bulk", async (req, res) => {
  try {
    const newUser = await userModel.insertMany(req.body);
    res.json({ msg: "Users Created", data: newUser });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Get Method
app.get("/getUser", async (req, res) => {
  try {
    const User = await userModel.find();
    res.json({
      msg: "user fetched succesfully",
      data: User,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Get By Id
app.get("/getById/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await userModel.findById(userId);

    res.json({ msg: "User with id", data: user });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Put Method
app.put("/updateUser/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const userData = req.body;
    const updatedUser = await userModel.findByIdAndUpdate(userId, userData);
    res.json({ msg: "user updated successfully", data: updatedUser });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Delete Method
app.delete("/deleteUser/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await userModel.findByIdAndDelete(userId);
    res.json({ msg: "user deleted successfully", data: user });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong",
      error: error.message,
    });
  }
});

// Server
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
