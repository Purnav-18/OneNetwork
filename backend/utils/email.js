const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // If no email password or in testing/mock mode, we can log it
  if (!process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'mockpass') {
    console.log('--- SIMULATED EMAIL SENDING ---');
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Body: ${options.message}`);
    console.log('-------------------------------');
    return;
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const message = {
    from: `${process.env.EMAIL_FROM || 'One Network <noreply@onenetwork.com>'}`,
    to: options.email,
    subject: options.subject,
    html: options.message, // can receive HTML or plain text
  };

  const info = await transporter.sendMail(message);
  console.log('Message sent: %s', info.messageId);
};

module.exports = sendEmail;
