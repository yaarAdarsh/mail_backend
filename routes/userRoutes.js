import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


router.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    await Promise.all([
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        html: `
                <h2>New Portfolio Contact</h2>

                <p><strong>Name:</strong> ${name}</p>

                <p><strong>Email:</strong> ${email}</p>

                <p><strong>Subject:</strong> ${subject}</p>

                <p><strong>Message:</strong></p>

                <p>${message}</p>
            `,
      }),
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Thanks for contacting me!",
        html: `
                <h2>Thank you, ${name}!</h2>

                <p>I have received your message and will get back to you as soon as possible.</p>

                <p><strong>Your message:</strong></p>
                <blockquote>${message}</blockquote>

                <br>
                <p>Regards,<br>Adarsh</p>
            `,
      }),
    ]);

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
});

export default router;
