const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding...');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

const products = [
    {
        name: 'Wireless Bluetooth Headphones',
        price: 89.99,
        description: 'High-quality noise-canceling wireless headphones with 20 hours of battery life.',
        stockQuantity: 50
    },
    {
        name: 'Smartphone Tripod Stand',
        price: 24.50,
        description: 'Adjustable smartphone tripod stand with remote shutter. Perfect for vlogging and photography.',
        stockQuantity: 100
    },
    {
        name: 'Gaming Mouse',
        price: 49.99,
        description: 'Ergonomic gaming mouse with customizable RGB lighting and 16000 DPI sensor.',
        stockQuantity: 75
    },
    {
        name: 'Mechanical Keyboard',
        price: 129.99,
        description: 'Tenkeyless mechanical keyboard with Cherry MX Red switches and solid aluminum frame.',
        stockQuantity: 30
    },
    {
        name: '4K Ultra HD Monitor',
        price: 349.00,
        description: '27-inch 4K UHD monitor with IPS panel, HDR support, and ultra-thin bezels.',
        stockQuantity: 20
    }
];

const importData = async () => {
    try {
        await connectToDB();
        await Product.deleteMany(); // Clear existing products
        console.log('Existing products cleared');

        await Product.insertMany(products);
        console.log('Data Imported successfully!');
        
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error}`);
        process.exit(1);
    }
};

importData();
