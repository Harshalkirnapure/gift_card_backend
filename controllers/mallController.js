const Mall = require("../models/Mall");
const { matchBrands } = require("../utils/matcher");
const { loadBrands } = require("../utils/loadBrands");

const brandList = loadBrands(); // Load once at startup

const saveMall = async (req, res) => {
  try {
    const mall = req.body; // mall JSON with directory

    const foundBrands = matchBrands(mall.directory, brandList);

    if (foundBrands.length === 0) {
      return res.status(200).json({ message: "No brands found, skipping mall." });
    }

    const mallRecord = new Mall({
      mallName: mall.Name,
      city: mall.City,
      state: mall.State,
      products: foundBrands
    });

    await mallRecord.save();
    res.status(201).json(mallRecord);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getMalls = async (req, res) => {
  try {
    const malls = await Mall.find();
    res.json(malls);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { saveMall, getMalls };
