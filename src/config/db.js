const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connString = process.env.MONGODB_URI;
    if (!connString) {
      throw new Error('MONGODB_URI environment variable is not defined');
    }

    const conn = await mongoose.connect(connString);

    console.log(`=========================================`);
    console.log(`  MongoDB Connected Successfully         `);
    console.log(`  Host: ${conn.connection.host}         `);
    console.log(`  Database: ${conn.connection.name}     `);
    console.log(`=========================================`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
