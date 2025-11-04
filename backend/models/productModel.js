const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please enter product name']
    },
    price: {
        type: Number,
        required: [true, 'Please enter product price']
    },
    description: String,
    rating: {
        type: Number,
        default: 0
    },
    images: [
        {
            image: String
        }
    ],
    category: String,
    seller: String,
    stock: {
        type: Number,
        default: 0
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const ProductModel = mongoose.model('Product', productSchema);

module.exports = ProductModel;
