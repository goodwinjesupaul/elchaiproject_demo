const Contact = require("../models/contactModel"); // adjust path if needed
const fs = require("fs");
const path = require("path");

module.exports = async function () {
  const filePath = path.join(__dirname, "../data/contactData.json");
  const rawData = fs.readFileSync(filePath, "utf-8");
  const jsonData = JSON.parse(rawData);

  await Contact.deleteMany();
  await Contact.create(jsonData);
  console.log("✅ seedContact complete");
};
