const Page = require("../models/pagesModel"); // adjust path if needed
const fs = require("fs");
const path = require("path");

module.exports = async function () {
  const filePath = path.join(__dirname, "../data/pageData.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const jsonData = JSON.parse(rawData);

  await Page.deleteMany();
  await Page.create(jsonData);
  console.log("✅ seedPage complete");
};
