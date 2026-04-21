let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
const crypto = require("crypto");
const OTP_model = require("../models/OTP.model");

let User = require("../models/userModel");
const { sendEmail } = require("../services/emailServices");

let signup = async (req, res) => {
  let { username, email } = req.body;
  let hash = await bcrypt.hash(req.body.password, 10);
  let user = await User.create({
    username: username,
    email: email,
    password: hash,
  });
  res.status(201).json({ user: user, message: "User signed up" });
};

let login = async (req, res) => {
  const {email, password} = req.body;
  if(!email || !password){
    return res.json({message:"Email and password are required"})
  }
  let user = await User.findOne({
    email: req.body.email,
  });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  let isMatched = await bcrypt.compare(req.body.password, user.password);
  if (!isMatched) {
    return res.status(403).json({ message: "wrong password" });
  }

  let token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET);
  res.cookie("accessToken", token, {
    httpOnly: false,
    secure: false, // true in production (https)
    sameSite: "lax",
  });
  res.status(200).json({ message: "Login successful", token });
};
let forgetPassword = async (req, res) => {
  try {
    let user = await User.findOne({
      email: req.body.email,
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    let OTP = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOTP = crypto.createHash("sha256").update(OTP).digest("hex");

    await sendEmail(req.body.email, "Password Reset OTP", `Your OTP is ${OTP}`);

    await OTP_model.updateOne(
      { email: req.body.email },
      {
        email: req.body.email,
        otp: hashedOTP,
        otpExpires: Date.now() + 5 * 60 * 1000,
      },
      { upsert: true },
    );
    res.status(200).json({ message: "OTP sent" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
let otpVerify = async (req, res) => {
  try {
    const inputEmail = req.body.email;
    const inputOtp =
      typeof req.body.OTP === "string" ? req.body.OTP : req.body.OTP?.OTP;

    if (!inputEmail || !inputOtp) {
      return res.status(400).json({ message: "email and OTP are required" });
    }

    const hashedInputOtp = crypto
      .createHash("sha256")
      .update(inputOtp)
      .digest("hex");

    const record = await OTP_model.findOne({ email: inputEmail });

    if (!record) {
      return res.status(404).json({ message: "OTP record not found" });
    }

    if (record.otp !== hashedInputOtp) {
      return res.status(401).json({ message: "Invalid OTP" });
    }
    if (record.otpExpires < Date.now()) {
      return res.status(401).json({ message: "OTP expired" });
    }
    await OTP_model.deleteOne({ email: inputEmail });
    return res.status(200).send("OTP verified successfully");
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

let changePassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res.status(400).json({
        message: "email and newPassword are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  signup,
  login,
  forgetPassword,
  otpVerify,
  changePassword,
};
