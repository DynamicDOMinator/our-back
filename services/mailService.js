import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: parseInt(process.env.MAIL_PORT),
  secure: true,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendMail = async ({ to, subject, html, attachments }) => {
  const mailOptions = {
    from: `"Website Contact Form" <${process.env.MAIL_USER}>`,
    to,
    subject,
    html,
  };
  
  if (attachments) {
    mailOptions.attachments = attachments;
  }
  
  await transporter.sendMail(mailOptions);
};
