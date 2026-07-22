const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/chapterController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.get('/subject/:subjectId', ctrl.getBySubject);
router.get('/:platformSlug/:batchSlug/:subjectSlug/:chapterSlug', ctrl.getBySlug);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);

module.exports = router;
