const express = require("express");
const controller = require("../controller/auth.controller.js");
const authMiddleware = require("../middleware/auth.middleware");
const { verify } = require("crypto");
const routes = express.Router();

routes.post("/signup", controller.signup);
routes.post("/login", controller.login);
routes.post("/forget-password", controller.forgetPassword);
routes.post("/otp-verify", controller.otpVerify);
routes.post("/change-password", controller.changePassword);

module.exports = routes;
