const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });

async function testMongooseConnection() {
  try {
    console.log('Testing Mongoose connection...');
    console.log('MONGODB_URI:', process.env.MONGODB_URI);
    
    // Add connection options
    const mongooseOptions = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };
    
    await mongoose.connect(process.env.MONGODB_URI, mongooseOptions);
    console.log('✅ Successfully connected to MongoDB via Mongoose!');
    
    // Test the connection state
    console.log('Connection state:', mongoose.connection.readyState);
    console.log('Connection readyState:', mongoose.STATES[mongoose.connection.readyState]);
    
    // Test creating a simple model and saving data
    const testSchema = new mongoose.Schema({
      name: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Insert a test document
    const testDoc = new TestModel({ name: 'Mongoose Connection Test' });
    await testDoc.save();
    console.log('✅ Successfully inserted test document via Mongoose!');
    
    // Retrieve the test document
    const retrievedDoc = await TestModel.findOne({ name: 'Mongoose Connection Test' });
    console.log('✅ Successfully retrieved test document via Mongoose:', retrievedDoc.name);
    
    // Clean up - delete the test document
    await TestModel.deleteOne({ name: 'Mongoose Connection Test' });
    console.log('✅ Test document cleaned up successfully!');
    
    await mongoose.connection.close();
    console.log('✅ Mongoose connection closed.');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB via Mongoose:', error.message);
    console.error('Error stack:', error.stack);
  }
}

testMongooseConnection();