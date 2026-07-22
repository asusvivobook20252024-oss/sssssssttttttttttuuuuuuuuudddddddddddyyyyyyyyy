const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/platformController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', ctrl.getAll);
router.get('/:slug', ctrl.getBySlug);
router.post('/', authenticate, authorize('admin', 'superadmin'), ctrl.create);
router.put('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);

module.exports = router;
