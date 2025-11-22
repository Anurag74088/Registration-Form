const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const mongoose = require('mongoose');
const crypto = require('crypto');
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
  verified: { type: Boolean, default: true },
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

const testResetPasswordFlow = async () => {
  try {
    console.log('Testing complete reset password flow...');
    
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mobiloitte-users';
    await mongoose.connect(MONGODB_URI);
    
    // Find the user
    const user = await User.findOne({ email: 'test3@example.com' });
    if (!user) {
      console.log('User not found');
      await mongoose.connection.close();
      return;
    }
    
    console.log('Found user:', user.email);
    
    // Generate a new reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
    
    // Set token and expiration (1 hour)
    user.resetPasswordToken = resetTokenHash;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour

    await user.save();
    
    console.log('Generated reset token:', resetToken);
    console.log('Saved hashed token:', resetTokenHash);
    
    // Test reset password with the token immediately
    console.log('Testing reset password...');
    const resetResponse = await fetch('http://localhost:5000/api/users/reset-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: resetToken, // Send the unhashed token
        password: 'NewTestPassword123!'
      })
    });

    const resetData = await resetResponse.json();
    console.log('Reset password response:', resetData);
    console.log('Reset password status:', resetResponse.status);
    
    await mongoose.connection.close();
  } catch (error) {
    console.error('Reset password flow test error:', error);
  }
};

testResetPasswordFlow();