const bcrypt = require('bcryptjs');

// Test user data
const testUser = {
  firstName: 'Test',
  lastName: 'User',
  fatherName: 'Test Father',
  email: 'test@example.com',
  password: 'TestPassword123!',
  mobile: '1234567890',
  dob: '1990-01-01',
  gender: 'Male',
  currentAddress: 'Test Address',
  permanentAddress: 'Test Address',
  state: 'Test State',
  country: 'Test Country',
  qualification: 'Test Qualification'
};

console.log('Test user data:', testUser);
console.log('Password before hashing:', testUser.password);

// Hash the password
bcrypt.genSalt(10, (err, salt) => {
  if (err) {
    console.error('Error generating salt:', err);
    return;
  }
  
  bcrypt.hash(testUser.password, salt, (err, hash) => {
    if (err) {
      console.error('Error hashing password:', err);
      return;
    }
    
    console.log('Hashed password:', hash);
    testUser.password = hash;
    console.log('Final user object:', testUser);
  });
});