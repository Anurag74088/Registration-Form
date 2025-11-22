const axios = require('axios');

// Test the email API endpoint
async function testEmail() {
  try {
    console.log('Testing email functionality...');
    
    const response = await axios.post('http://localhost:5000/api/test-email', {
      email: 'anandp51525@gmail.com'
    });
    
    console.log('Response:', response.data);
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testEmail();