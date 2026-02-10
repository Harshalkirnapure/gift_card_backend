const express = require("express");
const { saveMall, getMalls } = require("../controllers/mallController");

const router = express.Router();

router.post("/", saveMall);   // Save mall record
router.get("/", getMalls);    // Get all malls

module.exports = router;
