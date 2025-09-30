import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

// Configure your SMTP credentials here
const transporter = nodemailer.createTransport({
  host: 'smtp.yourprovider.com', // e.g. smtp.gmail.com
  port: 587,
  secure: false,
  auth: {
    user: 'sujaypalande24022001@gmail.com', // For testing
    pass: 'csxm iwrn uaux iceg' // Replace with actual password
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, company, service, message, sourcePage } = req.body;

  // Email to sujaypalande24022001@gmail.com (for testing, receives submissions)
  const mailToInfo = {
    from: 'sujaypalande24022001@gmail.com', // For testing
    to: 'sujaypalande24022001@gmail.com', // For testing
    subject: 'New Contact Form Submission',
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nService: ${service}\nMessage: ${message}\nSource: ${sourcePage}`
  };

  // Thank you email to user (only user's email receives reply)
  const mailToUser = {
    from: 'sujaypalande24022001@gmail.com', // For testing
    to: email,
    subject: 'Thank you for contacting Cybaem Tech!',
    text: `Dear ${name},\n\nThank you for reaching out to Cybaem Tech. We have received your message and will get back to you soon!\n\nBest regards,\nCybaem Tech Team`
  };

  try {
    await transporter.sendMail(mailToInfo);
    await transporter.sendMail(mailToUser);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
