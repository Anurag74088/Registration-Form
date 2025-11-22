// Script to help fix email configuration
console.log('=== EMAIL CONFIGURATION FIXER ===');
console.log('');

// Load environment variables
require('dotenv').config({ path: './backend/.env' });

console.log('Current Configuration:');
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? 'SET (length: ' + process.env.EMAIL_PASS.length + ')' : 'NOT SET');
console.log('');

// Check if using placeholder values
const isPlaceholderUser = process.env.EMAIL_USER === 'your_email@gmail.com';
const isPlaceholderPass = process.env.EMAIL_PASS === 'your_app_password';

if (isPlaceholderUser || isPlaceholderPass) {
  console.log('❌ ISSUE DETECTED:');
  console.log('You are still using placeholder values!');
  console.log('');
  
  console.log('🔧 HOW TO FIX:');
  console.log('1. Open /Users/monika/RRegis/backend/.env');
  console.log('2. Replace EMAIL_USER with your actual Gmail address');
  console.log('3. Replace EMAIL_PASS with a Gmail App Password');
  console.log('');
  console.log('📝 EXAMPLE:');
  console.log('EMAIL_USER=youremail@gmail.com');
  console.log('EMAIL_PASS=abcd1234efgh5678');
  console.log('');
  console.log('⚠️  IMPORTANT:');
  console.log('- Enable 2-Factor Authentication on your Google account');
  console.log('- Generate an App Password (not your regular password)');
  console.log('- App Passwords are 16 characters, remove spaces when using');
} else {
  console.log('✅ Configuration looks good!');
  console.log('Make sure your credentials are correct and 2FA is enabled.');
}