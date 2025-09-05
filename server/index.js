const express = require('express'); 
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const app = express();
const bodyParser = require('body-parser');
const path = require('path');
const PORT = 3188; 
require('dotenv').config();

// Security middleware
app.use(helmet());
app.use(cookieParser());

// Request logging
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static file serving
app.use("/public", express.static("public"));
app.use('/storage', express.static(path.join(__dirname, '..', 'storage')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Lead Management CRM API Server",
    version: "1.0.0",
    status: "running",
    timestamp: new Date().toISOString()
  });
});

// API Routes
// const MastersRouter = require("./Routes/MastersRouter");
// const EmployeesRouter = require("./Routes/EmployeesRouter");
const UsersRouter = require("./Routes/UsersRouter");
const LeadCrmRouter = require("./Routes/LeadCrmRouter");

// Mount routers
app.use("/User", UsersRouter);  // Legacy routes
// app.use("/Masters", MastersRouter);  // Legacy routes (disabled temporarily)
// app.use("/Employees", EmployeesRouter);  // Legacy routes (disabled temporarily)
app.use("/api/v1", LeadCrmRouter);  // New Lead CRM routes

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  // Multer errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 10MB.'
      });
    }
  }
  
  // Default error response
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Database initialization
const db = require('./Config/db');

// Start server with database initialization
const startServer = async () => {
  try {
    // Initialize database connections
    await db.initializeDatabases();
    
    // Start the HTTP server
    app.listen(PORT, (error) => { 
      if (!error) {
        console.log(`🚀 Lead Management CRM Server is running successfully!`);
        console.log(`📱 Server URL: http://localhost:${PORT}`);
        console.log(`🔌 API Base URL: http://localhost:${PORT}/api/v1`);
        console.log(`📊 Health Check: http://localhost:${PORT}/api/v1/health`);
        console.log(`📚 API Info: http://localhost:${PORT}/api/v1/info`);
        console.log(`⏰ Started at: ${new Date().toISOString()}`);
        console.log(`\n💡 If this is your first time running the server, make sure to run:`);
        console.log(`   node scripts/init-database.js`);
      } else {
        console.log("❌ Error occurred, server can't start:", error); 
      }
    });
    
  } catch (error) {
    console.error('💥 Failed to start server:', error.message);
    console.log('\n🔧 Please run the database initialization script:');
    console.log('   node scripts/init-database.js');
    process.exit(1);
  }
};

// Start the server
startServer(); 

