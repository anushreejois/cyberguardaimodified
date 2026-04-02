const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('🔄 Attempting to connect to MongoDB...');
    console.log('🔧 Connection String:', process.env.MONGODB_URI.replace(/:[^:]*@/, ':***@')); // Hide password
    
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log('✅ MongoDB Connected Successfully!');
    console.log(`📍 Database Host: ${conn.connection.host}`);
    console.log(`📝 Database Name: ${conn.connection.name}`);
    
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.error('🔧 Authentication Issue:');
      console.error('   - Check username and password in MONGODB_URI');
      console.error('   - Verify database user exists in MongoDB Atlas');
      console.error('   - Ensure IP address is whitelisted');
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;
