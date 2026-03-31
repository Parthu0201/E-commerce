const mongoose = require("mongoose");
const Feature = require("./models/Feature");
require("dotenv").config();

const mockBanners = [
  {
    image: "https://img.freepik.com/free-psd/horizontal-banner-online-fashion-sale_23-2148585404.jpg?w=1200&q=80",
  },
  {
    image: "https://img.freepik.com/free-psd/banner-template-concept-online-shopping_23-2148559364.jpg?w=1200&q=80",
  },
  {
    image: "https://img.freepik.com/premium-psd/horizontal-banner-template-online-fashion-sale_23-2148585406.jpg?w=1200&q=80",
  }
];

async function seedBanners() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("CONNECTED_SUCCESSFULLY: Connected to MongoDB for seeding banners.");

    await Feature.deleteMany({});
    console.log("CLEARED_EXISTING: Existing banners have been cleared.");

    await Feature.insertMany(mockBanners);
    console.log("INSERTED_SUCCESSFULLY: 3 Banner images have been added to the database.");

    mongoose.connection.close();
    console.log("CONNECTION_CLOSED: Database connection closed.");
  } catch (error) {
    console.error("SEED_ERROR:", error);
    process.exit(1);
  }
}

seedBanners();
