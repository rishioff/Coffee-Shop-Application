require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product.model');
const User = require('../models/User.model');

const connectDB = require('../config/database');

const sampleProducts = [
  {
    name: 'Cappuccino',
    description: 'with Chocolate',
    category: 'Cappuccino',
    price: 4.53,
    sizes: [
      { size: 'S', price: 3.53 },
      { size: 'M', price: 4.53 },
      { size: 'L', price: 5.53 },
    ],
    rating: 4.8,
    ratingCount: 230,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    ingredients: ['Espresso', 'Steamed Milk', 'Chocolate', 'Foam'],
    inStock: true,
    featured: true,
  },
  {
    name: 'Cappuccino',
    description: 'with Oat Milk',
    category: 'Cappuccino',
    price: 3.90,
    sizes: [
      { size: 'S', price: 2.90 },
      { size: 'M', price: 3.90 },
      { size: 'L', price: 4.90 },
    ],
    rating: 4.9,
    ratingCount: 185,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782ae4f?w=400',
    ingredients: ['Espresso', 'Oat Milk', 'Foam'],
    inStock: true,
    featured: true,
  },
  {
    name: 'Espresso',
    description: 'with Chocolate',
    category: 'Espresso',
    price: 4.20,
    sizes: [
      { size: 'S', price: 3.20 },
      { size: 'M', price: 4.20 },
      { size: 'L', price: 5.20 },
    ],
    rating: 4.6,
    ratingCount: 142,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400',
    ingredients: ['Espresso', 'Chocolate'],
    inStock: true,
    featured: false,
  },
  {
    name: 'Latte',
    description: 'with Milk',
    category: 'Latte',
    price: 3.80,
    sizes: [
      { size: 'S', price: 2.80 },
      { size: 'M', price: 3.80 },
      { size: 'L', price: 4.80 },
    ],
    rating: 4.5,
    ratingCount: 198,
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400',
    ingredients: ['Espresso', 'Steamed Milk', 'Foam'],
    inStock: true,
    featured: false,
  },
  {
    name: 'Americano',
    description: 'Rich and Bold',
    category: 'Americano',
    price: 3.50,
    sizes: [
      { size: 'S', price: 2.50 },
      { size: 'M', price: 3.50 },
      { size: 'L', price: 4.50 },
    ],
    rating: 4.7,
    ratingCount: 165,
    image: 'https://images.unsplash.com/photo-1532004491497-ba35c367d634?w=400',
    ingredients: ['Espresso', 'Hot Water'],
    inStock: true,
    featured: true,
  },
  {
    name: 'Mocha',
    description: 'with Whipped Cream',
    category: 'Mocha',
    price: 5.20,
    sizes: [
      { size: 'S', price: 4.20 },
      { size: 'M', price: 5.20 },
      { size: 'L', price: 6.20 },
    ],
    rating: 4.9,
    ratingCount: 210,
    image: 'https://images.unsplash.com/photo-1578374173705-0646d3e501f8?w=400',
    ingredients: ['Espresso', 'Chocolate', 'Steamed Milk', 'Whipped Cream'],
    inStock: true,
    featured: true,
  },
  {
    name: 'Machiato',
    description: 'Classic Italian',
    category: 'Machiato',
    price: 4.10,
    sizes: [
      { size: 'S', price: 3.10 },
      { size: 'M', price: 4.10 },
      { size: 'L', price: 5.10 },
    ],
    rating: 4.6,
    ratingCount: 132,
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
    ingredients: ['Espresso', 'Milk Foam'],
    inStock: true,
    featured: false,
  },
  {
    name: 'Flat White',
    description: 'Smooth and Velvety',
    category: 'Latte',
    price: 4.40,
    sizes: [
      { size: 'S', price: 3.40 },
      { size: 'M', price: 4.40 },
      { size: 'L', price: 5.40 },
    ],
    rating: 4.8,
    ratingCount: 176,
    image: 'https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=400',
    ingredients: ['Espresso', 'Microfoam Milk'],
    inStock: true,
    featured: false,
  },
];

const sampleUser = {
  name: 'Admin User',
  email: 'admin@coffeeshop.com',
  password: 'admin123',
  role: 'admin',
  phone: '+1234567890',
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    console.log('🗑️  Cleared existing data');

    // Insert sample data
    await Product.insertMany(sampleProducts);
    console.log('✅ Products seeded');

    await User.create(sampleUser);
    console.log('✅ Admin user created');

    console.log('🎉 Database seeded successfully!');
    console.log('👤 Admin credentials: admin@coffeeshop.com / admin123');

    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
