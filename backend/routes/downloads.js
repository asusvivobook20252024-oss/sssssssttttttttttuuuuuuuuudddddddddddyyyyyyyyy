const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/downloadController');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');

router.get('/file', optionalAuth, ctrl.downloadFile);
router.get('/history', authenticate, ctrl.getHistory);
router.get('/all', authenticate, authorize('admin', 'superadmin'), ctrl.getAllDownloads);

module.exports = router;
