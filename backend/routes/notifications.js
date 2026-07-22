const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notificationController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, ctrl.getNotifications);
router.put('/:id/read', authenticate, ctrl.markRead);
router.put('/read-all', authenticate, ctrl.markAllRead);
router.get('/admin/all', authenticate, authorize('admin', 'superadmin'), ctrl.getAll);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);

module.exports = router;
