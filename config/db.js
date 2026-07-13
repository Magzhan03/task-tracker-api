const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB podkluchena uspeshno');
  } catch (error) {
    console.error('oshibka podkluchenya k MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;