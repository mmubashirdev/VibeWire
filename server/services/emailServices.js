const { transporter } = require("../config/mailConfig");

const sendEmail = async (to, subject, text) => {
  try {
    const info = await transporter.sendMail({
      from: "mmubashir39705@gmail.com",
      to,
      subject,
      text,
    });
    console.log("Email send successfully");
  } catch (err) {
    console.log(err.message);
    throw err;
  }
};

module.exports = { sendEmail };
