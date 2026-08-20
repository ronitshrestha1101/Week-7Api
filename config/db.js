const mongoose = require('mongoose');
const dns = require('dns');

const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI && process.env.MONGODB_URI.startsWith('mongodb+srv')) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
      } catch (dnsError) {
        console.warn('Failed to set custom DNS servers:', dnsError.message);
      }
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
