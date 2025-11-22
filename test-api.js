const axios = require('axios');

// Test the backend API endpoints
async function testAPI() {
  try {
    console.log('Testing backend API...');
    
    // Test the root endpoint
    const rootResponse = await axios.get('http://localhost:5000/');
    console.log('Root endpoint response:', rootResponse.data);
    
    // Test the register endpoint (should return 400 since no data is sent)
    try {
      const registerResponse = await axios.post('http://localhost:5000/api/users/register');
      console.log('Register endpoint response:', registerResponse.data);
    } catch (error) {
      if (error.response) {
        console.log('Register endpoint error (expected):', error.response.status, error.response.data);
      } else {
        console.log('Register endpoint error:', error.message);
      }
    }
    
    console.log('API test completed successfully');
  } catch (error) {
    console.error('API test error:', error.message);
  }
}

testAPI();