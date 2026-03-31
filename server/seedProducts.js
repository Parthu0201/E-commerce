const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const mockProducts = [
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
    title: "Nike Air Max 270",
    description: "The Nike Air Max 270 is a stylish and comfortable sneaker for men. Perfect for running and everyday use.",
    category: "men",
    brand: "nike",
    price: 150,
    salePrice: 120,
    totalStock: 50,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    title: "Adidas UltraBoost 21",
    description: "Unmatched comfort and energy return with every step. Great for professional athletes.",
    category: "men",
    brand: "adidas",
    price: 180,
    salePrice: 160,
    totalStock: 30,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
    title: "Zara Women's Casual Jacket",
    description: "Elevate your style with this trendy casual jacket. Perfect for all seasons.",
    category: "women",
    brand: "zara",
    price: 90,
    salePrice: 75,
    totalStock: 25,
    averageReview: 4.2,
  },
  {
    image: "https://images.unsplash.com/photo-1584917083654-7b67d5c0acac?q=80&w=1000&auto=format&fit=crop",
    title: "H&M Floral Summer Dress",
    description: "Lightweight and breathable dress, ideal for warm summer days.",
    category: "women",
    brand: "h&m",
    price: 45,
    salePrice: 35,
    totalStock: 40,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1519233922483-817834a73410?q=80&w=1000&auto=format&fit=crop",
    title: "Puma Kids' Sport Shoes",
    description: "Durable and flexible shoes for active kids. Designed for play and comfort.",
    category: "kids",
    brand: "puma",
    price: 60,
    salePrice: 50,
    totalStock: 60,
    averageReview: 4.4,
  },
  {
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=1000&auto=format&fit=crop",
    title: "Levi's 501 Original Jeans",
    description: "The original button-fly jean, a style that's been timeless for generations.",
    category: "men",
    brand: "levi",
    price: 80,
    salePrice: 70,
    totalStock: 45,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1000&auto=format&fit=crop",
    title: "Nike Training Duffel Bag",
    description: "Ample storage for your gym essentials and more. Durable and easy to carry.",
    category: "accessories",
    brand: "nike",
    price: 55,
    salePrice: 40,
    totalStock: 20,
    averageReview: 4.3,
  },
  {
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1000&auto=format&fit=crop",
    title: "Adidas Originals Cap",
    description: "Classic design with the iconic trefoil logo. A must-have accessory.",
    category: "accessories",
    brand: "adidas",
    price: 25,
    salePrice: 20,
    totalStock: 100,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1551107644-79075bc74f26?q=80&w=1000&auto=format&fit=crop",
    title: "Puma Winter Boots",
    description: "Keep your feet warm and dry in style with these sturdy winter boots.",
    category: "footwear",
    brand: "puma",
    price: 130,
    salePrice: 110,
    totalStock: 15,
    averageReview: 4.1,
  },
  {
    image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?q=80&w=1000&auto=format&fit=crop",
    title: "Levi's Denim Jacket",
    description: "A versatile layer that only gets better with age. The classic denim jacket.",
    category: "women",
    brand: "levi",
    price: 95,
    salePrice: 85,
    totalStock: 30,
    averageReview: 4.9,
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("CONNECTED_SUCCESSFULLY: Connected to MongoDB for seeding.");

    // Optional: Clear existing products
    // await Product.deleteMany({});
    // console.log("CLEARED_EXISTING: Existing products have been cleared.");

    await Product.insertMany(mockProducts);
    console.log("INSERTED_SUCCESSFULLY: 10 Mock products have been added to the database.");

    mongoose.connection.close();
    console.log("CONNECTION_CLOSED: Database connection closed.");
  } catch (error) {
    console.error("SEED_ERROR:", error);
    process.exit(1);
  }
}

seedProducts();
