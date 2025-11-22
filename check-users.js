const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });
const User = require('./backend/models/User');

async function checkUsers() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!');
    
    console.log('Fetching all users...');
    const users = await User.find({});
    console.log(`Found ${users.length} users:`);
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}, Verified: ${user.verified}, Created: ${user.createdAt}`);
    });
    
    await mongoose.connection.close();
    console.log('✅ Connection closed.');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

checkUsers();