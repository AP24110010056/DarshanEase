const express = require('express');
const router = express.Router();
const { getTemples, getTempleById, createTemple, updateTemple, deleteTemple } = require('../controllers/templeController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getTemples);
router.get('/:id', getTempleById);

// Admin only routes
router.post('/', protect, admin, createTemple);
router.put('/:id', protect, admin, updateTemple);
router.delete('/:id', protect, admin, deleteTemple);

module.exports = router;
