import { validationResult } from "express-validator";
import { sendMail } from "../services/mailService.js";

export const sendEmail = async (req, res) => {
  // 🛡️ Check for validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  // ✅ Get data from body
  const { name, contact, message, interestedIn } = req.body;
  const attachment = req.file; // Optional file attachment
  
  // Determine if contact is email or phone
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const contactType = isEmail ? 'email' : 'phone';

  try {
    const subject = `🚀 New Inquiry from ${name} via ${contactType === 'email' ? 'Email' : 'Phone'}`;

    // ✨ Professional Corporate Email Template - Official Website Style
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Business Inquiry</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        </style>
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #111827; line-height: 1.6;">
        <div style="max-width: 680px; margin: 0 auto; background-color: #1f2937; color: #e5e7eb; border: 1px solid #374151; border-radius: 8px; overflow: hidden;">
          
          <!-- Professional Header -->
          <div style="background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%); padding: 0; position: relative; overflow: hidden;">
            <div style="position: absolute; top: 0; right: 0; width: 200px; height: 200px; background: rgba(255,255,255,0.05); border-radius: 50%; transform: translate(50%, -50%);"></div>
            <div style="position: absolute; bottom: 0; left: 0; width: 150px; height: 150px; background: rgba(255,255,255,0.03); border-radius: 50%; transform: translate(-50%, 50%);"></div>
            <div style="padding: 50px 40px; position: relative; z-index: 1;">
              <div style="text-align: center;">
                <div style="display: inline-block; background: rgba(255,255,255,0.15); padding: 20px; border-radius: 16px; margin-bottom: 24px; backdrop-filter: blur(10px);">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <h1 style="color: #ffffff; margin: 0 0 12px; font-size: 32px; font-weight: 700; letter-spacing: -0.025em;">New Business Inquiry</h1>
                 <p style="color: #ffffff; margin: 0; font-size: 18px; font-weight: 400;">A potential client has submitted a project inquiry</p>
              </div>
            </div>
          </div>

          <!-- Main Content -->
          <div style="padding: 48px 40px;">
            
            <!-- Client Information -->
            <div style="margin-bottom: 40px;">
              <h2 style="color: #f3f4f6; font-size: 24px; font-weight: 600; margin: 0 0 24px; letter-spacing: -0.025em;">Client Information</h2>
              
              <div style="display: grid; gap: 24px;">
                <div style="border: 1px solid #374151; border-radius: 12px; padding: 24px; background: #111827; box-shadow: 0 4px 6px rgba(0,0,0,0.2);">
                  <div style="display: flex; align-items: center; margin-bottom: 12px;">
                    <div style="width: 40px; height: 40px; background: #1e3a8a; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p style="margin: 0; font-size: 14px; font-weight: 500; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em;">Full Name</p>
                       <p style="margin: 4px 0 0; font-size: 20px; font-weight: 600; color: #f3f4f6;">${name}</p>
                    </div>
                  </div>
                </div>

                <div style="border: 1px solid #374151; border-radius: 12px; padding: 24px; background: #111827; box-shadow: 0 4px 6px rgba(0,0,0,0.2);">
                  <div style="display: flex; align-items: center; margin-bottom: 12px;">
                    <div style="width: 40px; height: 40px; background: #065f46; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <p style="margin: 0; font-size: 14px; font-weight: 500; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em;">${contactType === 'email' ? 'Email Address' : 'Phone Number'}</p>
                       <p style="margin: 4px 0 0; font-size: 18px; font-weight: 500; color: #f3f4f6;">
                         ${contactType === 'email' 
                           ? `<a href="mailto:${contact}" style="color: #93c5fd; text-decoration: none;">${contact}</a>`
                           : `<a href="tel:${contact}" style="color: #93c5fd; text-decoration: none;">${contact}</a>`
                         }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Services of Interest -->
            <div style="margin-bottom: 40px;">
              <h2 style="color: #f3f4f6; font-size: 24px; font-weight: 600; margin: 0 0 24px; letter-spacing: -0.025em;">Services of Interest</h2>
              <div style="border: 1px solid #374151; border-radius: 12px; padding: 24px; background: #111827; box-shadow: 0 4px 6px rgba(0,0,0,0.2);">
                <div style="display: flex; flex-wrap: wrap; gap: 12px;">
                  ${interestedIn
                    .map(
                      (service) => `
                    <span style="background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%); color: #ffffff; padding: 10px 20px; border-radius: 8px; font-size: 14px; font-weight: 500; display: inline-block; box-shadow: 0 2px 4px rgba(30, 64, 175, 0.5); border: 1px solid #3b82f6;">
                      ${service}
                    </span>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <!-- Project Details -->
            ${message ? `
            <div style="margin-bottom: 40px;">
              <h2 style="color: #f3f4f6; font-size: 24px; font-weight: 600; margin: 0 0 24px; letter-spacing: -0.025em;">Project Details</h2>
              <div style="border: 1px solid #374151; border-radius: 12px; padding: 24px; background: #111827; box-shadow: 0 4px 6px rgba(0,0,0,0.2);">
                <div style="background: #1f2937; border-radius: 8px; padding: 20px; border-left: 4px solid #3b82f6;">
                  <p style="margin: 0; color: #f3f4f6; font-size: 16px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
                </div>
              </div>
            </div>
            ` : ''}

            ${
              attachment
                ? `
            <!-- Attachment -->
            <div style="margin-bottom: 40px;">
              <h2 style="color: #f3f4f6; font-size: 24px; font-weight: 600; margin: 0 0 24px; letter-spacing: -0.025em;">Attachment</h2>
              <div style="border: 2px solid #3b82f6; border-radius: 12px; padding: 24px; background: #111827; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                <div style="display: flex; align-items: center; padding: 16px; background: #1e3a8a; border: 1px solid #3b82f6; border-radius: 8px;">
                  <div style="width: 48px; height: 48px; background: #2563eb; border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-right: 16px;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59722 21.9983 8.005 21.9983C6.41278 21.9983 4.88583 21.3658 3.76 20.24C2.63417 19.1142 2.00166 17.5872 2.00166 15.995C2.00166 14.4028 2.63417 12.8758 3.76 11.75L12.95 2.56C13.7006 1.80944 14.7186 1.38755 15.78 1.38755C16.8414 1.38755 17.8594 1.80944 18.61 2.56C19.3606 3.31056 19.7825 4.32856 19.7825 5.39C19.7825 6.45144 19.3606 7.46944 18.61 8.22L9.41 17.41C9.03494 17.7851 8.52556 17.9961 7.995 17.9961C7.46444 17.9961 6.95506 17.7851 6.58 17.41C6.20494 17.0349 5.99389 16.5256 5.99389 15.995C5.99389 15.4644 6.20494 14.9551 6.58 14.58L15.07 6.1" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div style="flex: 1;">
                    <p style="margin: 0 0 4px; font-size: 16px; font-weight: 700; color: #f3f4f6;">${
                      attachment.originalname
                    }</p>
                    <p style="margin: 0; font-size: 14px; color: #e5e7eb; font-weight: 500;">${(
                      attachment.size / 1024
                    ).toFixed(1)} KB • ${attachment.mimetype}</p>
                    <p style="margin: 4px 0 0; font-size: 13px; color: #93c5fd; font-weight: 600;">File attached to this email</p>
                  </div>
                </div>
                <div style="margin-top: 12px; padding: 8px; background-color: #1e3a8a; border-radius: 6px; text-align: center; border: 1px solid #3b82f6;">
                  <p style="margin: 0; font-size: 13px; color: #93c5fd; font-weight: 500;">The file has been securely attached to this email</p>
                </div>
              </div>
            </div>
            `
                : ""
            }

            <!-- Action Section -->
            <div style="text-align: center; padding: 32px; background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%); border-radius: 12px; margin-bottom: 32px;">
              <h3 style="color: #ffffff; margin: 0 0 12px; font-size: 22px; font-weight: 600;">Ready to Connect?</h3>
              <p style="color: #ffffff; margin: 0 0 24px; font-size: 16px;">Click below to respond to this inquiry</p>
              ${contactType === 'email' 
                ? `<a href="mailto:${contact}" style="display: inline-block; background: #ffffff; color: #1e40af; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); transition: all 0.2s ease;">Email Client</a>`
                : `<a href="tel:${contact}" style="display: inline-block; background: #ffffff; color: #1e40af; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); transition: all 0.2s ease;">Call Client</a>`
              }
            </div>
          </div>

          <!-- Professional Footer -->
          <div style="background: #111827; padding: 32px 40px; border-top: 1px solid #374151; text-align: center;">
            <p style="margin: 0 0 8px; font-size: 14px; color: #e5e7eb; font-weight: 500;">This inquiry was submitted through your website contact form</p>
            <p style="margin: 0; font-size: 13px; color: #9ca3af;">Received on ${new Date().toLocaleDateString(
              "en-US",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }
            )}</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // ✉️ Send email
    const mailOptions = { to: process.env.MAIL_USER, subject, html };
    if (attachment) {
      mailOptions.attachments = [
        {
          filename: attachment.originalname,
          content: attachment.buffer,
          contentType: attachment.mimetype,
        },
      ];
    }
    await sendMail(mailOptions);

    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).json({
      error: "Failed to send email",
      detail: error.message,
    });
  }
};
