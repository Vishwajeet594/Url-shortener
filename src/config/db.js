const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing in environment variables');
  }

  await mongoose.connect(mongoUri);

  if (process.env.NODE_ENV !== 'production') {
    console.log('MongoDB connected');
  }
};

module.exports = connectDB;
