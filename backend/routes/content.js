const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/contentController');
const { upload } = require('../middleware/upload');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/:type/:id', ctrl.getById);
router.post('/:type', authenticate, authorize('admin', 'superadmin'), upload.single('file'), ctrl.create);
router.put('/:type/:id', authenticate, authorize('admin', 'superadmin'), upload.single('file'), ctrl.update);
router.delete('/:type/:id', authenticate, authorize('admin', 'superadmin'), ctrl.remove);

module.exports = router;
