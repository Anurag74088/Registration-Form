// Script to test reset password email configuration
console.log('Reset Password Email Configuration Check:');
console.log('=====================================');

// Load environment variables
require('dotenv').config({ path: './backend/.env' });

console.log('EMAIL_HOST:', process.env.EMAIL_HOST || 'smtp.gmail.com');
console.log('EMAIL_PORT:', process.env.EMAIL_PORT || 587);
console.log('EMAIL_USER:', process.env.EMAIL_USER || 'NOT SET');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '**** (SET)' : 'NOT SET');

// Check if using placeholder values
const isPlaceholderUser = process.env.EMAIL_USER === 'your_email@gmail.com';
const isPlaceholderPass = process.env.EMAIL_PASS === 'your_app_password';

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || isPlaceholderUser || isPlaceholderPass) {
  console.log('\n❌ EMAIL CONFIGURATION ISSUE:');
  console.log('The email service is not properly configured.');
  if (isPlaceholderUser || isPlaceholderPass) {
    console.log('You are still using placeholder values from the template.');
  }
  console.log('\nTo fix this issue:');
  console.log('1. Open backend/.env file');
  console.log('2. Replace EMAIL_USER with your actual Gmail address');
  console.log('3. Replace EMAIL_PASS with an App Password (not your regular password)');
  console.log('4. For Gmail, you need to:');
  console.log('   - Enable 2-Factor Authentication on your Google account');
  console.log('   - Generate an App Password specifically for this application');
  console.log('   - Use the App Password as your EMAIL_PASS');
} else {
  console.log('\n✅ Email configuration appears to be set.');
  console.log('However, the credentials may still be invalid.');
  console.log('If emails are not sending, verify the credentials are correct.');
}