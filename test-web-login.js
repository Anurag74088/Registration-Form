const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const testWebLogin = async () => {
  try {
    console.log('Testing web login functionality...');
    
    // Test login with test3@example.com
    const response1 = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test3@example.com',
        password: 'NewTestPassword123!'
      })
    });

    const data1 = await response1.json();
    console.log('Login response for test3@example.com:', data1);
    console.log('Response status:', response1.status);
    
    // Test login with anunew099@gmail.com
    const response2 = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'anunew099@gmail.com',
        password: '123456789'
      })
    });

    const data2 = await response2.json();
    console.log('Login response for anunew099@gmail.com:', data2);
    console.log('Response status:', response2.status);
    
  } catch (error) {
    console.error('Web login test error:', error);
  }
};

testWebLogin();