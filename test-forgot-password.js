const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const testForgotPassword = async () => {
  try {
    console.log('Testing forgot password functionality...');
    
    const response = await fetch('http://localhost:5000/api/users/forgot-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com'
      })
    });

    const data = await response.json();
    console.log('Forgot password response:', data);
    console.log('Response status:', response.status);
  } catch (error) {
    console.error('Forgot password test error:', error);
  }
};

testForgotPassword();