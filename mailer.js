import nodemailer from 'nodemailer';
import { config } from './config.js';

const transporter = nodemailer.createTransport(config.smtp);

export async function sendEmail(hrName, hrEmail, companyName) {
  const { fullName, role, mobileNumber, githubLink, linkedinLink, portfolioLink, resumePath } = config.candidateDetails;

  const subject = `Application for ${role} Position at ${companyName}`;
  const html = `
    <p>Dear ${hrName},</p>
    <p>I hope you are doing well.</p>
    <p>I am writing to express my interest in the ${role} position at ${companyName}. I am a ${role} with experience in building scalable web applications using the MERN stack and modern DevOps practices.</p>
    <p>I have worked on multiple projects involving React, Node.js, MongoDB, and cloud technologies like AWS. I am passionate about writing clean, efficient code and solving real-world problems.</p>
    <p>I have attached my resume for your review. You can also explore my work through my portfolio:<br>
    <a href="${portfolioLink}">${portfolioLink}</a></p>
    <p>I would appreciate the opportunity to discuss how my skills and experience align with your team’s needs.</p>
    <p>Thank you for your time and consideration.</p>
    <p>Best regards,<br>
    ${fullName}</p>
    <p>
      Mobile: ${mobileNumber}<br>
      LinkedIn: <a href="${linkedinLink}">LinkedIn Profile</a><br>
      GitHub: <a href="${githubLink}">GitHub Profile</a>
    </p>
  `;

  const mailOptions = {
    from: config.senderEmail,
    to: hrEmail,
    subject: subject,
    html: html,
    attachments: [
      {
        filename: 'Brajesh-kumar-chaurasiya-resume.pdf',
        path: resumePath
      }
    ]
  };

  return transporter.sendMail(mailOptions);
}
