require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const logger = require('./config/logger');

const authRoutes = require('./routes/auth');
const intelRoutes = require('./routes/intel');
const adminRoutes = require('./routes/admin');
const filesRoutes = require('./routes/files');

const { authMiddleware } = require('./middleware/auth');

const app = express();

app.use(helmet());
app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    logger.info('Connected to MongoDB');
  })
  .catch((error) => {
    logger.error(`Database connection error: ${error.message}`);
    process.exit(1);
  });

app.use('/api/auth', authRoutes);
app.use('/api/intel', authMiddleware, intelRoutes);
app.use('/api/admin', authMiddleware, adminRoutes);
app.use('/api/files', filesRoutes);

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((error, req, res, next) => {
  logger.error(`Unhandled error: ${error.message}`);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Intel Backend Server running on port ${PORT}`);
  console.log(`🔐 Server is OPERATIONAL`);
  console.log(`🗄️  Database: Connected`);
  console.log(`📊 Admin Panel: http://localhost:${PORT}/admin`);
});