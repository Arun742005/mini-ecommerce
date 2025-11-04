// const express = require('express');
// // const { getProducts, getSingleProducts } = require('../controller/productController');
// const { getProducts, getSingleProducts, createDummyProduct } = require('../controller/productController');

// const router = express.Router();

// router.route('/products').get(getProducts);
// router.route('/products/:id').get(getSingleProducts);
// router.route('/products/createDummy').post(createDummyProduct);


// module.exports = router;
const express = require('express');
const {
  getProducts,
  getSingleProducts,
  createDummyProduct
} = require('../controller/productController');

const router = express.Router();

// Make sure these are correct function names from your controller
router.route('/products').get(getProducts);
router.route('/products/:id').get(getSingleProducts);
router.route('/products/createDummy').post(createDummyProduct);

module.exports = router;
