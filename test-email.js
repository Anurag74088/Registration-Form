const dotenv = require('dotenv');
dotenv.config({ path: './backend/.env' });

const { sendOTPEmail } = require('./backend/utils/emailSender');
const { sendResetPasswordEmail } = require('./backend/utils/resetPasswordEmail');

// Test the email functionality
const testEmail = async () => {
  try {
    console.log('Testing email functionality...');
    const result = await sendResetPasswordEmail('test@example.com', 'test-token-12345');
    console.log('Email test result:', result);
  } catch (error) {
    console.error('Email test error:', error);
  }
};

testEmail();