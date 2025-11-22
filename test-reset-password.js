const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const testResetPassword = async () => {
  try {
    console.log('Testing reset password functionality...');
    
    // First, let's get a user to generate a reset token
    const forgotResponse = await fetch('http://localhost:5000/api/users/forgot-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com'
      })
    });

    const forgotData = await forgotResponse.json();
    console.log('Forgot password response:', forgotData);
    console.log('Response status:', forgotResponse.status);
    
    // Note: We can't actually test the reset functionality without the token
    // which would be sent via email. But we can verify the endpoint exists.
    
  } catch (error) {
    console.error('Reset password test error:', error);
  }
};

testResetPassword();