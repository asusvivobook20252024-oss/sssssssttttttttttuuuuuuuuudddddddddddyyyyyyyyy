const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/batchController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.get('/platform/:platformSlug', ctrl.getByPlatform);
router.get('/:platformSlug/:batchSlug', ctrl.getBySlug);
router.get('/:id/announcements', ctrl.getAnnouncements);
router.get('/:id/updates', ctrl.getUpdates);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);
router.post('/:batchId/favourite', authenticate, ctrl.toggleFavourite);

module.exports = router;
