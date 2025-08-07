// utils/sendEmail.js
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendApprovalEmail = async (to, studentName, status, role) => {
  const mailOptions = {
    from: `"${role}" <${process.env.EMAIL_USER}>`,
    to,
    subject: `${role} Status Update`,
    html: `
      <p>Dear ${studentName},</p>
      <p>Your compliance form has been <strong style="color:${
        status.toLowerCase() === "approved" ? "green" : "red"
      }">${status}</strong> by the <strong>${role}</strong>.</p>
      <p>Regards,<br/>${role} Panel</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendApprovalEmail;
