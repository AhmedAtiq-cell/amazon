const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },

    category: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    image: {
        type: String
    },

    description: {
        type: String
    },

    features: {
        type: [String]
    }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;