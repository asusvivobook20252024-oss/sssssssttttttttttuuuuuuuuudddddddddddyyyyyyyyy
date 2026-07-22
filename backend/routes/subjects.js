const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/subjectController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.get('/batch/:batchId', ctrl.getByBatch);
router.get('/:platformSlug/:batchSlug/:subjectSlug', ctrl.getBySlug);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);

module.exports = router;
