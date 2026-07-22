const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/lectureController');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.get('/chapter/:chapterId', ctrl.getByChapter);
router.get('/:id', optionalAuth, ctrl.getById);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);
router.post('/:lectureId/progress', authenticate, ctrl.saveProgress);

module.exports = router;
