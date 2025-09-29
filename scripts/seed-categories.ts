import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Category from '../models/category';

dotenv.config();

const categories = [
  {
    name: 'Home Decor',
    slug: 'home-decor',
    description: 'Beautiful handmade items to decorate your home.',
    sortOrder: 1,
  },
  {
    name: 'Jewelry',
    slug: 'jewelry',
    description: 'Unique handcrafted jewelry pieces.',
    sortOrder: 2,
  },
  {
    name: 'Stationery',
    slug: 'stationery',
    description: 'Artisan paper goods and writing tools.',
    sortOrder: 3,
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Handmade bags, scarves, and more.',
    sortOrder: 4,
  },
  {
    name: 'Art & Prints',
    slug: 'art-prints',
    description: 'Original artwork and high-quality prints.',
    sortOrder: 5,
  },
];

async function seedCategories() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    console.log('✅ Connected to MongoDB');

    await Category.deleteMany({});
    await Category.insertMany(categories);
    console.log('🌱 Categories seeded successfully');

    mongoose.disconnect();
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedCategories();