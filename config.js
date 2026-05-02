import dotenv from 'dotenv';
dotenv.config();

export const config = {
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  },

  senderEmail: process.env.SENDER_EMAIL || process.env.SMTP_USER,

  maxEmailsPerRun: parseInt(process.env.MAX_EMAILS_PER_RUN || '10', 10),

  candidateDetails: {
    fullName: 'Brajesh Kumar Chaurasiya',
    role: 'Full Stack Developer',
    mobileNumber: '+917999733177',
    githubLink: 'https://github.com/KumarBrajesh12',
    linkedinLink: 'https://www.linkedin.com/in/brajesh-kumar-chaurasiya-483b08204/',
    experience: '3+ years',
    skills: 'MERN Stack, Node.js, Next.js, React.js, AWS, Docker, Kubernetes, CI/CD, Monitoring, Alerting, Logging, Debugging, Troubleshooting, Performance Optimization, Security best practices',
    portfolioLink: 'https://learning-base-theta.vercel.app/portfolio',
    resumePath: './Brajesh-kumar-chaurasiya-resume.pdf'
  }
};