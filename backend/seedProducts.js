// seedProducts.js
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');

const products = [
  { name: 'Classic White T-Shirt', description: 'Comfort cotton tee', price: 399, image: 'https://picsum.photos/seed/1/400/400', category: 'Men', sizes: ['S','M','L','XL'], stock: 50 },
  { name: 'Blue Denim Jeans', description: 'Slim fit denim', price: 1299, image: 'https://picsum.photos/seed/2/400/400', category: 'Men', sizes: ['30','32','34'], stock: 30 },
  { name: 'Black Hoodie', description: 'Warm fleece hoodie', price: 1499, image: 'https://picsum.photos/seed/3/400/400', category: 'Unisex', sizes: ['M','L','XL'], stock: 40 },
  { name: 'Floral Summer Dress', description: 'Lightweight summer dress', price: 999, image: 'https://picsum.photos/seed/4/400/400', category: 'Women', sizes: ['S','M','L'], stock: 25 },
  { name: 'Formal Shirt', description: 'Office wear shirt', price: 799, image: 'https://picsum.photos/seed/5/400/400', category: 'Men', sizes: ['M','L','XL'], stock: 35 },
  { name: 'Chinos', description: 'Casual chinos', price: 1099, image: 'https://picsum.photos/seed/6/400/400', category: 'Men', sizes: ['30','32','34'], stock: 20 },
  { name: 'Leather Jacket', description: 'Stylish jacket', price: 3999, image: 'https://picsum.photos/seed/7/400/400', category: 'Men', sizes: ['M','L'], stock: 10 },
  { name: 'Running Shoes', description: 'Light running shoes', price: 2499, image: 'https://picsum.photos/seed/8/400/400', category: 'Unisex', sizes: ['8','9','10'], stock: 60 },
  { name: 'Casual Skirt', description: 'Everyday skirt', price: 699, image: 'https://picsum.photos/seed/9/400/400', category: 'Women', sizes: ['S','M','L'], stock: 30 },
  { name: 'Striped Polo', description: 'Polo t-shirt', price: 599, image: 'https://picsum.photos/seed/10/400/400', category: 'Men', sizes: ['M','L','XL'], stock: 45 },
  { name: 'Joggers', description: 'Comfort joggers', price: 799, image: 'https://picsum.photos/seed/11/400/400', category: 'Unisex', sizes: ['S','M','L'], stock: 50 },
  { name: 'Summer Hat', description: 'Sun hat', price: 299, image: 'https://picsum.photos/seed/12/400/400', category: 'Accessories', sizes: [], stock: 100 },
  { name: 'Denim Jacket', description: 'Classic denim jacket', price: 2199, image: 'https://picsum.photos/seed/13/400/400', category: 'Men', sizes: ['M','L'], stock: 15 },
  { name: 'Maxi Dress', description: 'Flowy maxi dress', price: 1299, image: 'https://picsum.photos/seed/14/400/400', category: 'Women', sizes: ['S','M','L'], stock: 22 },
  { name: 'Sweatshirt', description: 'Cozy sweatshirt', price: 899, image: 'https://picsum.photos/seed/15/400/400', category: 'Unisex', sizes: ['M','L','XL'], stock: 40 },
  { name: 'Formal Trousers', description: 'Business trousers', price: 1099, image: 'https://picsum.photos/seed/16/400/400', category: 'Men', sizes: ['30','32','34'], stock: 18 },
  { name: 'Leather Belt', description: 'Genuine leather belt', price: 399, image: 'https://picsum.photos/seed/17/400/400', category: 'Accessories', sizes: [], stock: 80 },
  { name: 'Evening Gown', description: 'Party wear gown', price: 4999, image: 'https://picsum.photos/seed/18/400/400', category: 'Women', sizes: ['S','M','L'], stock: 5 },
  { name: 'Casual Shirt (Women)', description: 'Everyday top', price: 699, image: 'https://picsum.photos/seed/19/400/400', category: 'Women', sizes: ['S','M','L'], stock: 40 },
  { name: 'Beanie', description: 'Winter beanie', price: 249, image: 'https://picsum.photos/seed/20/400/400', category: 'Accessories', sizes: [], stock: 120 }
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Products seeded');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
