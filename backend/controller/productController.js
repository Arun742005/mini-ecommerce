// const ProductModel = require('../models/productModel');

// // Get all products
// exports.getProducts = async (req, res, next) => {
//   const products = await ProductModel.find({});
//   res.json({
//     success: true,
//     products
//   });
// };

// // Get single product (temporary message)
// exports.getSingleProducts = (req, res, next) => {
//   res.json({
//     success: true,
//     message: 'Get single product working!'
//   });
// };

const ProductModel = require('../models/productModel');

//Get Product API - /api/v1/products
exports.getProducts = async (req, res, next) => {
  try {
    // Support both ?keyword= and ?Keyword=
    const key = req.query.keyword || req.query.Keyword;

    // Build query dynamically
    const query = key
      ? { name: { $regex: key, $options: 'i' } } // case-insensitive regex match
      : {};

    // Fetch filtered (or all) products
    const products = await ProductModel.find(query);

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
    });
  }
};



//Get Single API - /api/v1/product/:id
exports.getSingleProducts = async (req, res, next) => {
  console.log(req.params.id,'id')
  try {
      const product = await ProductModel.findById(req.params.id);
      res.json({
        success: true,
        product
      });
  } catch (error) {
    res.json({
        success: false,
        message : error.message
      });
  }
};

exports.createDummyProduct = async (req, res, next) => {
  try {
    const product = await ProductModel.create({
      name: 'Sample Product',
      price: 999,
      description: 'Test product to verify MongoDB connection',
      rating: 4.5,
      images: [{ image: 'sample.jpg' }],
      category: 'Electronics',
      seller: 'Demo Seller',
      stock: 10,
      numOfReviews: 2,
      createdAt: new Date()
    });
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
