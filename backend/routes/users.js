const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');

router.get('/dashboard', authenticate, ctrl.getDashboard);
router.get('/bookmarks', authenticate, ctrl.getBookmarks);
router.post('/bookmarks', authenticate, ctrl.toggleBookmark);
router.get('/favourites', authenticate, ctrl.getFavourites);

module.exports = router;
