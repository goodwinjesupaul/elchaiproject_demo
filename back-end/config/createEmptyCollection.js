const mongoose = require("mongoose");
const Technology = require("../models/technologyModel");

async function createEmptyCollection() {
  await mongoose.connection.createCollection("technologies");
  console.log("✅ Empty collection created!");
}

module.exports = createEmptyCollection;
