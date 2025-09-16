const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description:
      "High-quality wireless headphones with noise cancellation and 20-hour battery life.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "Electronics",
    stock: 15,
  },
  {
    name: "Coffee Maker",
    description:
      "Premium coffee maker with programmable settings and thermal carafe.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    category: "Kitchen",
    stock: 8,
  },
  {
    name: "Running Shoes",
    description:
      "Comfortable running shoes with excellent cushioning and breathable material.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Sports",
    stock: 25,
  },
  {
    name: "Desk Lamp",
    description:
      "Modern LED desk lamp with adjustable brightness and USB charging port.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    category: "Home",
    stock: 12,
  },
  {
    name: "Smartphone",
    description:
      "Latest smartphone with 128GB storage, dual camera, and all-day battery.",
    price: 699.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    category: "Electronics",
    stock: 20,
  },
  {
    name: "Yoga Mat",
    description:
      "Premium yoga mat with excellent grip and cushioning for all types of yoga.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
    category: "Sports",
    stock: 30,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce"
    );
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log("Sample products inserted:", products.length);

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
