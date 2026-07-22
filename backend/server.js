require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
const config = require('./config');

const app = express();

const uploadDir = path.resolve(__dirname, '../uploads');
const downloadDir = path.resolve(__dirname, '../downloads');
[uploadDir, downloadDir].forEach((d) => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); });

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: [config.frontendUrl, config.adminUrl, 'http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: config.rateLimitWindow,
  max: config.rateLimitMax,
  message: { success: false, message: 'Too many requests' },
});
app.use('/api/', limiter);

app.use('/uploads', express.static(uploadDir));
app.use('/downloads', express.static(downloadDir));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/platforms', require('./routes/platforms'));
app.use('/api/batches', require('./routes/batches'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/chapters', require('./routes/chapters'));
app.use('/api/lectures', require('./routes/lectures'));
app.use('/api/content', require('./routes/content'));
app.use('/api/search', require('./routes/search'));
app.use('/api/downloads', require('./routes/downloads'));
app.use('/api/users', require('./routes/users'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/admin', require('./routes/admin'));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'StudyZenith API is running', version: '1.0.0' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal server error' });
});

app.listen(config.port, () => {
  console.log(`StudyZenith API running on port ${config.port}`);
  console.log('Designed & Developed by Rajeev Kumar');
});

module.exports = app;
