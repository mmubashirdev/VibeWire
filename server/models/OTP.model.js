const mongoose = require("mongoose");

const OTPSchema = mongoose.Schema({
  email: String,
  otp: String,
  otpExpires: Date,
});

const OTP_Model = mongoose.model("OTP", OTPSchema);
module.exports = OTP_Model;
