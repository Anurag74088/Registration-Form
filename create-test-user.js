const mongoose = require('mongoose');
require('dotenv').config();

// User schema
const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  fatherName: String,
  email: { type: String, unique: true },
  password: String,
  mobile: String,
  dob: String,
  gender: String,
  currentAddress: String,
  permanentAddress: String,
  state: String,
  country: String,
  qualification: String,
  verified: { type: Boolean, default: true }, // Set to true to skip OTP verification
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mobiloitte-users';
console.log('Connecting to MongoDB...');

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB successfully');
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: 'test2@example.com' });
    if (existingUser) {
      console.log('Test user already exists:', existingUser.email);
      await mongoose.connection.close();
      return;
    }
    
    // Create test user
    const testUser = new User({
      firstName: 'Test2',
      lastName: 'User2',
      fatherName: 'Test Father2',
      email: 'test2@example.com',
      password: '$2b$10$qjBEWR6WpZNQFUfF5kizPuuklR3k8K84F/4b4B1F/xqbspzLUZnya', // Hashed version of 'TestPassword123!'
      mobile: '1234567891',
      dob: '1990-01-02',
      gender: 'Female',
      currentAddress: 'Test Address2',
      permanentAddress: 'Test Address2',
      state: 'Test State2',
      country: 'Test Country2',
      qualification: 'Test Qualification2',
      verified: true // Skip OTP verification
    });
    
    try {
      await testUser.save();
      console.log('Test user created successfully:', testUser.email);
    } catch (error) {
      console.error('Error creating test user:', error);
    }
    
    await mongoose.connection.close();
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });