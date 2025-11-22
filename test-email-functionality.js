require('dotenv').config({ path: './backend/.env' });
const { sendOTPEmail } = require('./backend/utils/emailSender');

// Test the email sending functionality directly
async function testEmailFunctionality() {
  try {
    console.log('Testing email functionality...');
    
    // Test sending an OTP email
    const email = 'anandp51525@gmail.com';
    const otp = '123456';
    
    console.log(`Sending OTP ${otp} to ${email}`);
    const result = await sendOTPEmail(email, otp);
    
    if (result.success) {
      console.log('Email sent successfully!');
      console.log('Message ID:', result.messageId);
    } else {
      console.log('Failed to send email:');
      console.log('Error:', result.error);
      console.log('Code:', result.code);
      console.log('Command:', result.command);
    }
  } catch (error) {
    console.error('Error in testEmailFunctionality:', error);
  }
}

testEmailFunctionality();