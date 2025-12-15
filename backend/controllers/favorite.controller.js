const Favorite = require('../models/Favorite.model');
const Product = require('../models/Product.model');

// @desc    Get user favorites
// @route   GET /api/favorites
// @access  Private
exports.getFavorites = async (req, res) => {
  try {
    let favorite = await Favorite.findOne({ user: req.user._id }).populate('products');

    if (!favorite) {
      favorite = await Favorite.create({ user: req.user._id, products: [] });
    }

    res.json({
      success: true,
      data: favorite,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Add product to favorites
// @route   POST /api/favorites/:productId
// @access  Private
exports.addFavorite = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    let favorite = await Favorite.findOne({ user: req.user._id });

    if (!favorite) {
      favorite = new Favorite({ user: req.user._id, products: [] });
    }

    // Check if already in favorites
    if (favorite.products.includes(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Product already in favorites',
      });
    }

    favorite.products.push(productId);
    await favorite.save();
    await favorite.populate('products');

    res.json({
      success: true,
      data: favorite,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove product from favorites
// @route   DELETE /api/favorites/:productId
// @access  Private
exports.removeFavorite = async (req, res) => {
  try {
    const { productId } = req.params;

    const favorite = await Favorite.findOne({ user: req.user._id });

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: 'Favorites not found',
      });
    }

    favorite.products = favorite.products.filter(
      (id) => id.toString() !== productId
    );

    await favorite.save();
    await favorite.populate('products');

    res.json({
      success: true,
      data: favorite,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Toggle favorite
// @route   POST /api/favorites/:productId/toggle
// @access  Private
exports.toggleFavorite = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    let favorite = await Favorite.findOne({ user: req.user._id });

    if (!favorite) {
      favorite = new Favorite({ user: req.user._id, products: [productId] });
      await favorite.save();
      await favorite.populate('products');
      return res.json({
        success: true,
        data: favorite,
        action: 'added',
      });
    }

    const index = favorite.products.indexOf(productId);
    let action = 'added';

    if (index > -1) {
      favorite.products.splice(index, 1);
      action = 'removed';
    } else {
      favorite.products.push(productId);
    }

    await favorite.save();
    await favorite.populate('products');

    res.json({
      success: true,
      data: favorite,
      action,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
