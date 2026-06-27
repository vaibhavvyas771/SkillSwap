const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_ID,
    pass: process.env.APP_PASSWORD,
  },
});

const sendConnectionRequestEmail = async (toEmail, toName, fromName) => {
  try {
    await transporter.sendMail({
      from: `SkillSwap <${process.env.EMAIL_ID}>`,
      to: toEmail,
      subject: `${fromName} wants to connect with you on SkillSwap!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 24px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #1B3A5C;">New Connection Request</h2>
          <p>Hi <strong>${toName}</strong>,</p>
          <p><strong>${fromName}</strong> wants to connect with you on SkillSwap to exchange skills!</p>
          <a href="${process.env.FRONTEND_URL || "http://localhost:5173"}/connections" 
             style="display:inline-block; margin-top:16px; padding: 10px 24px; background:#1B3A5C; color:#fff; text-decoration:none; border-radius:6px;">
            View Request
          </a>
          <p style="margin-top: 24px; color: #888; font-size: 12px;">SkillSwap — Peer-to-Peer Skill Exchange</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Email error:", err.message);
  }
};

const sendConnectionAcceptedEmail = async (toEmail, toName, fromName) => {
  try {
    await transporter.sendMail({
      from: `SkillSwap <${process.env.EMAIL_ID}>`,
      to: toEmail,
      subject: `${fromName} accepted your connection request!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 24px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #0F6E56;">Connection Accepted!</h2>
          <p>Hi <strong>${toName}</strong>,</p>
          <p><strong>${fromName}</strong> accepted your connection request. You can now chat and exchange skills!</p>
          <a href="${process.env.FRONTEND_URL || "http://localhost:5173"}/home" 
             style="display:inline-block; margin-top:16px; padding: 10px 24px; background:#0F6E56; color:#fff; text-decoration:none; border-radius:6px;">
            Start Chatting
          </a>
        </div>
      `,
    });
  } catch (err) {
    console.error("Email error:", err.message);
  }
};

module.exports = { sendConnectionRequestEmail, sendConnectionAcceptedEmail };
