const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');
const { apiLimiter } = require('./middleware/rateLimiter');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: true, // Allow all origins for testing/development, configure properly in production
    credentials: true,
  })
);

// Body parser
app.use(express.json());

// Manual cookie parser middleware
app.use((req, res, next) => {
  const rc = req.headers.cookie;
  req.cookies = {};
  if (rc) {
    rc.split(';').forEach((cookie) => {
      const parts = cookie.split('=');
      req.cookies[parts.shift().trim()] = decodeURI(parts.join('='));
    });
  }
  next();
});

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Apply general API rate limiter
app.use('/api', apiLimiter);

// Import Route files
const authRoutes = require('./routes/authRoutes');
const networkRoutes = require('./routes/networkRoutes');
const planRoutes = require('./routes/planRoutes');
const rechargeRoutes = require('./routes/rechargeRoutes');
const profileRoutes = require('./routes/profileRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/networks', networkRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/recharges', rechargeRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/admin', adminRoutes);

// Base route for connectivity check
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to One Network API Gateway' });
});

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

module.exports = app; // For testing
