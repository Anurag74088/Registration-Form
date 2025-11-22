const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const testLogin = async () => {
  try {
    console.log('Testing login functionality with new password...');
    
    const response = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test3@example.com',
        password: 'NewTestPassword123!'
      })
    });

    const data = await response.json();
    console.log('Login response:', data);
    console.log('Response status:', response.status);
  } catch (error) {
    console.error('Login test error:', error);
  }
};

testLogin();