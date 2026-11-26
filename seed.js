require('dotenv').config();

const connectDB = require('./config/db');
const Product = require('./models/Product');
const products = require('./data/products');

const importProducts = async () => {
    try {
        await connectDB();

        const existingProducts = await Product.countDocuments();

        if (existingProducts > 0) {
            console.log('Products already exist in MongoDB.');
            process.exit(0);
        }

        await Product.insertMany(products);

        console.log(`${products.length} products imported successfully!`);

        process.exit(0);
    } catch (error) {
        console.error('Import failed:', error.message);
        process.exit(1);
    }
};

importProducts();