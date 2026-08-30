const app = require('./app');
const connectDB = require('./config/db');
const seedDB = require('./data/dbSeeder');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to Database
  await connectDB();

  // Run database seeding if empty
  await seedDB();

  // Start HTTP Server
  const server = app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`  FieldFlow API Server is running        `);
    console.log(`  Port: ${PORT}                          `);
    console.log(`  Environment: ${process.env.NODE_ENV}  `);
    console.log(`=========================================`);
  });

  // Graceful shutdown handling
  const gracefulShutdown = () => {
    console.log('Signal received: closing HTTP server');
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
  };

  process.on('SIGTERM', gracefulShutdown);
  process.on('SIGINT', gracefulShutdown);
};

startServer();
