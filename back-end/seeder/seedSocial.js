// seedSocial.js
const mongoose = require("mongoose");
const Social = require("../models/socialModel"); // adjust path if needed
const fs = require("fs");
const path = require("path");

module.exports = async function () {
  const filePath = path.join(__dirname, "../data/socialData.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const jsonData = JSON.parse(rawData);

  await Social.deleteMany();
  await Social.create(jsonData);
  console.log("✅ seedSocial complete");
};
