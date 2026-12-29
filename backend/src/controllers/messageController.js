const User = require("../models/userModel");
const Message = require("../models/messageModel");
const cloudinary = require("../lib/cloudinary");

// GET USERS FOR THE SIDEBAR
exports.getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } });

    res.status(200).json({
      status: "success",
      data: {
        users: filteredUsers,
      },
    });
  } catch (err) {
    console.log("Error in getUsersForSidebar: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};

// GET MESSAGES B/W TWO USERS
exports.getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

    res.status(200).json({
      status: "success",
      data: {
        messages,
      },
    });
  } catch (err) {
    console.log("Error in getMessages: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};

// SEND MESSAGE
exports.sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl;

    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
      image,
    });

    // TO DO: Realtime functionality goes here => socket.io

    res.status(201).json({
      status: "success",
      data: {
        newMessage,
      },
    });
  } catch (err) {
    console.log("Error in sendMessage: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};
