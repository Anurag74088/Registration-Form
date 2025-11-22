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
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mobiloitte-users';
console.log('Connecting to MongoDB...');

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB successfully');
    
    // Check if there are any users
    try {
      const users = await User.find({});
      console.log('Number of users in database:', users.length);
      if (users.length > 0) {
        console.log('First user:', {
          email: users[0].email,
          verified: users[0].verified
        });
      }
    } catch (error) {
      console.error('Error querying users:', error);
    }
    
    await mongoose.connection.close();
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });