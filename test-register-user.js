const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const registerUser = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        firstName: 'Register',
        lastName: 'Test',
        fatherName: 'Register Father',
        email: 'register@example.com',
        password: 'RegisterPassword123!',
        mobile: '9876543210',
        dob: '1995-05-05',
        gender: 'Male',
        currentAddress: 'Register Address',
        permanentAddress: 'Register Address',
        state: 'Register State',
        country: 'Register Country',
        qualification: 'Register Qualification'
      })
    });

    const data = await response.json();
    console.log('Registration response:', data);
  } catch (error) {
    console.error('Registration error:', error);
  }
};

registerUser();