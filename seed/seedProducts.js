require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const products = [
  { title: 'AirFlex Runner', description: 'Lightweight running shoes for daily training and city walks.', category: 'Footwear', brand: 'Nike', price: 4999, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'StreetCore Hoodie', description: 'Soft cotton hoodie with a relaxed fit and minimal branding.', category: 'Clothing', brand: 'H&M', price: 1999, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Pulse Smartwatch', description: 'Fitness tracking, notifications, and all-day battery life.', category: 'Electronics', brand: 'Samsung', price: 12999, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'NoiseCancel Pro', description: 'Wireless over-ear headphones with active noise cancellation.', category: 'Electronics', brand: 'Sony', price: 8999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Urban Backpack', description: 'Water-resistant backpack for work, travel, and daily commute.', category: 'Accessories', brand: 'Wildcraft', price: 2499, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', inStock: false },
  { title: 'FitDry Tee', description: 'Breathable gym t-shirt with moisture-wicking fabric.', category: 'Clothing', brand: 'Adidas', price: 1199, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'VisionX Laptop', description: 'Thin and powerful laptop for work, coding, and media.', category: 'Electronics', brand: 'Dell', price: 64999, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Classic Denim Jacket', description: 'Timeless jacket with a structured fit and premium wash.', category: 'Clothing', brand: 'Levis', price: 3499, image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'TrailBlaze Boots', description: 'Durable outdoor boots designed for rough terrain.', category: 'Footwear', brand: 'Puma', price: 5799, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Luma Desk Lamp', description: 'Modern LED desk lamp with adjustable brightness.', category: 'Home', brand: 'Philips', price: 1799, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Kitchen Master Pan', description: 'Non-stick frying pan suitable for everyday cooking.', category: 'Home', brand: 'Prestige', price: 1499, image: 'https://images.unsplash.com/photo-1584990347449-a5d5d70f7be4?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'SnapShot Camera', description: 'Compact digital camera with sharp image processing.', category: 'Electronics', brand: 'Canon', price: 22999, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80', inStock: false },
  { title: 'Comfort Sofa Throw', description: 'Cozy decorative throw for sofa and bedroom styling.', category: 'Home', brand: 'Ikea', price: 999, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'Summit Water Bottle', description: 'Insulated steel bottle that keeps drinks cold for hours.', category: 'Accessories', brand: 'Milton', price: 799, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'CoreFit Yoga Mat', description: 'Comfortable anti-slip yoga mat for workouts at home.', category: 'Fitness', brand: 'Decathlon', price: 1399, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80', inStock: true },
  { title: 'PowerLift Dumbbells', description: 'Adjustable dumbbell set for strength training.', category: 'Fitness', brand: 'Cult', price: 4299, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80', inStock: true }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();
