require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// READ: Get all products
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ: Get one product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findOne({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE: Add a new product
app.post('/api/products', async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);

        res.status(201).json({
            message: 'Product created successfully',
            product: newProduct
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE: Update an existing product
app.patch('/api/products/:id', async (req, res) => {
    try {
        const allowedFields = [
            'category',
            'name',
            'price',
            'image',
            'description',
            'features'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const updatedProduct = await Product.findOneAndUpdate(
            { id: req.params.id },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({
            message: 'Product updated successfully',
            product: updatedProduct
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete a product
app.delete('/api/products/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findOneAndDelete({
            id: req.params.id
        });

        if (!deletedProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({
            message: 'Product deleted successfully',
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server after connecting to MongoDB
const startServer = async () => {
    try {
        await connectDB();

        app.listen(5000, () => {
            console.log('Server is running on http://localhost:5000');
        });
    } catch (error) {
        console.error('Server could not start:', error.message);
    }
};

startServer();