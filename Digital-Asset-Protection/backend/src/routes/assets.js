const express = require('express');
const router = express.Router();
const assetsController = require('../controllers/assetsController');

// Create a new asset
router.post('/', assetsController.createAsset);

// Get all assets
router.get('/', assetsController.getAllAssets);

// Get a single asset by ID
router.get('/:id', assetsController.getAssetById);

// Update an asset by ID
router.put('/:id', assetsController.updateAsset);

// Delete an asset by ID
router.delete('/:id', assetsController.deleteAsset);

module.exports = router;