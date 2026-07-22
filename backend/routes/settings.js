const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/settingsController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getSettings);
router.put('/', authenticate, authorize('admin', 'superadmin'), ctrl.updateSettings);

module.exports = router;
