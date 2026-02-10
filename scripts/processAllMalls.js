const mongoose = require("mongoose");
const fs = require("fs");
const Mall = require("../models/Mall");
const { matchBrands } = require("../utils/matcher");
const { loadBrands } = require("../utils/loadBrands");
require("dotenv").config();

async function runBatch() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true
    });
    console.log("MongoDB connected");

    // Load brand list
    const brandList = loadBrands();

    // Load mall list JSON
    const malls = JSON.parse(fs.readFileSync("./data/malls.json", "utf-8"));

    for (const mall of malls) {
      const foundBrands = matchBrands(mall.directory, brandList);

      if (foundBrands.length > 0) {
        const mallRecord = new Mall({
          mallName: mall.Name,
          city: mall.City,
          state: mall.State,
          products: foundBrands
        });

        await mallRecord.save();
        console.log(`✅ Saved: ${mall.Name} (${foundBrands.length} brands)`);
      } else {
        console.log(`⏭️ Skipped: ${mall.Name} (no brands found)`);
      }
    }

    console.log("Batch processing complete!");
    mongoose.disconnect();
  } catch (err) {
    console.error("Error:", err);
  }
}

runBatch();
