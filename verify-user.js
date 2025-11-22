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
  verified: { type: Boolean, default: false },
  otp: String,
  otpExpires: Date,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mobiloitte-users';
console.log('Connecting to MongoDB...');

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB successfully');
    
    // Find the test user and verify them
    try {
      const user = await User.findOne({ email: 'test2@example.com' });
      if (user) {
        console.log('Found user:', user.email);
        console.log('Current verification status:', user.verified);
        
        // Verify the user
        user.verified = true;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();
        
        console.log('User verified successfully');
        console.log('New verification status:', user.verified);
      } else {
        console.log('User not found');
      }
    } catch (error) {
      console.error('Error verifying user:', error);
    }
    
    await mongoose.connection.close();
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });