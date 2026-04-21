let nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "mmubashir39705@gmail.com",
    pass: "esepizvyhxbkiozo",
  },
});

module.exports = { transporter };
