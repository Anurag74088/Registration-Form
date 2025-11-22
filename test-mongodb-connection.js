const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });

async function testMongoDBConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('MONGODB_URI:', process.env.MONGODB_URI);
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Successfully connected to MongoDB!');
    
    // Test creating a simple collection
    const testSchema = new mongoose.Schema({
      name: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Insert a test document
    const testDoc = new TestModel({ name: 'MongoDB Connection Test' });
    await testDoc.save();
    console.log('✅ Successfully inserted test document!');
    
    // Retrieve the test document
    const retrievedDoc = await TestModel.findOne({ name: 'MongoDB Connection Test' });
    console.log('✅ Successfully retrieved test document:', retrievedDoc.name);
    
    // Clean up - delete the test document
    await TestModel.deleteOne({ name: 'MongoDB Connection Test' });
    console.log('✅ Test document cleaned up successfully!');
    
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed.');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);
  }
}

testMongoDBConnection();