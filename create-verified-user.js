const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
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
    
    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('TestPassword123!', salt);
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: 'test3@example.com' });
    if (existingUser) {
      console.log('Test user already exists:', existingUser.email);
      await mongoose.connection.close();
      return;
    }
    
    // Create test user
    const testUser = new User({
      firstName: 'Test3',
      lastName: 'User3',
      fatherName: 'Test Father3',
      email: 'test3@example.com',
      password: hashedPassword,
      mobile: '1234567892',
      dob: '1990-01-03',
      gender: 'Other',
      currentAddress: 'Test Address3',
      permanentAddress: 'Test Address3',
      state: 'Test State3',
      country: 'Test Country3',
      qualification: 'Test Qualification3',
      verified: true // Skip OTP verification
    });
    
    try {
      await testUser.save();
      console.log('Test user created successfully:', testUser.email);
      console.log('Password hash:', testUser.password);
    } catch (error) {
      console.error('Error creating test user:', error);
    }
    
    await mongoose.connection.close();
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });