const User = require("./../models/userModel");
const bcrypt = require("bcryptjs");
const { generateToken } = require("./../lib/utils.js");
const cloudinary = require("../lib/cloudinary");

// SIGN UP
exports.signup = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    if (!fullName || !email || !password)
      return res.status(400).json({
        status: "fail",
        message: "All fields are required",
      });

    if (password.length < 6) {
      return res.status(400).json({
        status: "fail",
        message: "Password must be at least 6 characters",
      });
    }

    const user = await User.findOne({ email });

    if (user)
      return res
        .status(400)
        .json({ status: "fail", message: "Email already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    if (newUser) {
      generateToken(newUser._id, res);
      await newUser.save();

      res.status(201).json({
        status: "success",
        data: {
          user: newUser,
        },
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (err) {
    console.log("Error in signup controller: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};

// LOG IN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        status: "fail",
        message: "All fields are required",
      });

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.correctPassword(password, user.password)))
      return res.status(400).json({
        status: "fail",
        message: "Invalid credentials",
      });

    generateToken(user._id, res);

    return res.status(200).json({
      status: "success",
      data: {
        user,
      },
    });
  } catch (err) {
    console.log("Error in login controller: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
  }
};

// LOG OUT
exports.logout = (req, res) => {
  try {
    res.clearCookie("jwt");
    res.status(200).json({
      status: "success",
      message: "Logged out successfully",
    });
  } catch (err) {
    console.log("Error in logout controller: ", err.message);
    res.status(500).json({
      status: "fail",
      message: "Internal Server Error",
    });
  }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    const userId = req.user._id;

    if (!profilePic) {
      return res.status(400).json({
        status: "fail",
        message: "Profile picture is required",
      });
    }

    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true }
    );

    res.status(200).json({
      status: "success",
      data: {
        user: updatedUser,
      },
    });
  } catch (err) {
    console.log("Error in updatepProfile controller: ", err.message);
    res.status(500).json({
      status: "fail",
      message: "Internal Server Error",
    });
  }
};

// CHECK AUTH
exports.checkAuth = async (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: {
        user: req.user
      }
    })
  } catch (err) {
    console.log("Error in checkAuth controller: ", err.message);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error"
    })
  }
}
