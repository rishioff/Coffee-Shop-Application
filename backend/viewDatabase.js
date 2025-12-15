require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');
    
    // Get all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📂 Collections in database:');
    collections.forEach(col => console.log(`  - ${col.name}`));
    console.log('');
    
    // Get products
    const Product = require('./models/Product');
    const products = await Product.find();
    console.log(`☕ Coffee Products (${products.length} items):`);
    products.forEach(p => {
      console.log(`  - ${p.name} ($${p.price}) - ${p.category}`);
    });
    console.log('');
    
    // Get users
    const User = require('./models/User');
    const users = await User.find();
    console.log(`👥 Users (${users.length}):`);
    users.forEach(u => {
      console.log(`  - ${u.name} (${u.email}) - Role: ${u.role}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

connectDB();
