// controller.js
const User = require("./model");

const getData = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const postData = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.json({ message: "Data added successfully", data: newUser });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const putData = async (req, res) => {
  try {
    const name = req.params.name;
    const updatedUser = await User.findOneAndUpdate(
      { name: name },
      req.body,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Data not found" });
    }
    res.json({ message: "Data updated successfully", data: updatedUser });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteData = async (req, res) => {
  try {
    const name = req.params.name;
    const deletedUser = await User.findOneAndDelete({ name });

    if (!deletedUser) {
      return res.status(404).json({ message: "Data not found" });
    }
    res.json({ message: "Data deleted successfully", data: deletedUser });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { getData, postData, putData, deleteData };
