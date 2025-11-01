const mongoose = require("mongoose");
const Footer = require("../models/footerModel"); // adjust path if needed
const fs = require("fs");
const path = require("path");

module.exports = async function () {
  const filePath = path.join(__dirname, "../data/footerData.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const jsonData = JSON.parse(rawData);

  await Footer.deleteMany();
  await Footer.create(jsonData);
  console.log("✅ seedFooter complete");
};
