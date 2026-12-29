const jwt = require("jsonwebtoken");
const User = require("./../models/userModel");

exports.protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({
        status: "fail",
        message: "Unauthorized - No Token Provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({
        status: "fail",
        message: "Unauthorized - Invalid Token",
      });
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User Not Found",
      });
    }

    req.user = user;

    next();
  } 
  catch (err) {

    console.log("Error in the protectRoute middleware");

    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
    });
    
  }
};
