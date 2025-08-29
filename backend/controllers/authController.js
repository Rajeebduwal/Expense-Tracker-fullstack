const express = require("express");
const user = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//register controller
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //check if username already exist or not

    const checkUsername = await user.findOne({
      $or: [{ username }, { email }],
    });

    if (checkUsername) {
      return res.status(400).json({
        status: "False",
        message: "Username or email already exist",
      });
    }

    //using bcryptjs to hash password
    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, salt);

    //inserting user detail in the database
    const newUser = await user.create({
      username,
      email,
      password: hashedpassword,
    });

    if (newUser) {
      return res.status(201).json({
        status: "Success",
        message: "Inserted successfully",
      });
    } else {
      return res.status(400).json({
        status: "False",
        message: "OHH NOOO, Error occured",
      });
    }
  } catch (e) {
    console.log("Some error occured", e);
  }
};

//login controller

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkvalidUser = await user.findOne({ email });

    if (!checkvalidUser) {
      return res.status(400).json({
        status: "Not success",
        message: "iNVALID CREDENTIALS",
      });
    }

    const chechPassword = await bcrypt.compare(
      password,
      checkvalidUser.password
    );

    if (!chechPassword) {
      return res.status(400).json({
        status: "Not success",
        message: "Passowrd not matching",
      });
    }

    //create access token
    const detail = jwt.sign(
      {
        userId: checkvalidUser._id,
        email: checkvalidUser.email,
        username: checkvalidUser.username,
        role: checkvalidUser.role,
      },
      process.env.JWT_SECRETE_KEY,
      {
        expiresIn: "55m",
      }
    );

    res.status(200).json({
      success:true,
      status: "success",
      message: "Login successfull",
      detail,
    });
  } catch (e) {
    console.log("Some error occured", e);
  }
};

const homeRoutes = async (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      message: `Welcome, ${req.userInfo.username}!`,
    });
  } catch (e) {
    res.status(500).json({
      status: "failed",
      message: "Something went wrong",
    });
  }
};
const logout = async (req, res) => {
  try {
    
    return res.status(200).json({
      status: "success",
      message: "Logout successful. Please clear token on client side."
    });
  } catch (e) {
    return res.status(500).json({
      status: "failed",
      message: "Something went wrong during logout"
    });
  }
};

const getMe = async (req, res) => {
  try {
    // req.userInfo is from JWT middleware
    const { userId, email, username, role } = req.userInfo;

    return res.status(200).json({
      status: "success",
      user: {
        userId,
        username,
        email,
        role,
      },
    });
  } catch (e) {
    console.log("Error in getMe:", e);
    return res.status(500).json({
      status: "failed",
      message: "Something went wrong",
    });
  }
};


module.exports = { register, login, homeRoutes, logout,getMe };
