const axios = require('axios');

// Test registration with sample data
async function testRegistration() {
  try {
    console.log('Testing user registration...');
    
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      fatherName: 'Test Father',
      email: 'testuser@example.com',
      password: 'password123',
      mobile: '1234567890',
      dob: '1990-01-01',
      gender: 'Male',
      currentAddress: '123 Test Street, Test City',
      permanentAddress: '123 Test Street, Test City',
      state: 'Test State',
      country: 'Test Country',
      qualification: 'Test Qualification'
    };
    
    console.log('Sending registration request with data:', userData);
    
    const response = await axios.post('http://localhost:5000/api/users/register', userData);
    console.log('Registration response:', response.data);
  } catch (error) {
    console.error('Registration error:', error.response ? error.response.data : error.message);
  }
}

testRegistration();