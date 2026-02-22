import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, text) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASS  
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  });
};
import { sendEmail } from "./utils/email.js";

app.post("/api/leads/:id/email", protect, adminOnly, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Lead not found" });

    await sendEmail(lead.email, "Follow up", "Hello! This is a follow-up email.");
    res.json({ success: true, message: "Email sent" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});