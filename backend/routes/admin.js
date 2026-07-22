const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/adminController');
const { upload } = require('../middleware/upload');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/dashboard', authenticate, authorize('admin', 'superadmin'), ctrl.getDashboard);
router.get('/users', authenticate, authorize('admin', 'superadmin'), ctrl.getUsers);
router.put('/users/:id', authenticate, authorize('admin', 'superadmin'), ctrl.updateUser);
router.delete('/users/:id', authenticate, authorize('superadmin'), ctrl.deleteUser);
router.get('/logs', authenticate, authorize('admin', 'superadmin'), ctrl.getLogs);
router.get('/download-permissions', authenticate, authorize('admin', 'superadmin'), ctrl.getDownloadPermissions);
router.post('/download-permissions', authenticate, authorize('admin', 'superadmin'), ctrl.setDownloadPermission);
router.put('/download-permissions/:id', authenticate, authorize('admin', 'superadmin'), ctrl.updateDownloadPermission);
router.post('/upload/:type', authenticate, authorize('admin', 'superadmin'), upload.single('file'), ctrl.uploadFile);

module.exports = router;
