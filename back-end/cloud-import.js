const fs = require("fs");
const path = require("path");
const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const mongoURI = process.env.DB_CONNECTION;
const backupDir = path.join(__dirname, "backup");
async function importData() {
  const client = new MongoClient(mongoURI);
  await client.connect();
  const db = client.db();

  const files = fs.readdirSync(backupDir);

  for (const file of files) {
    if (file.endsWith(".json")) {
      const collectionName = file.split("-")[0];
      const filePath = path.join(backupDir, file);
      const jsonData = JSON.parse(fs.readFileSync(filePath, "utf8"));

      if (!Array.isArray(jsonData) || jsonData.length === 0) {
        console.log(`⏭️ Skipping empty collection: ${collectionName}`);
        continue;
      }

      // Convert _id strings to ObjectId
      const parsedData = jsonData.map((doc) => {
        if (
          doc._id &&
          typeof doc._id === "string" &&
          /^[a-f\d]{24}$/i.test(doc._id)
        ) {
          doc._id = new ObjectId(doc._id);
        }
        return doc;
      });

      const collection = db.collection(collectionName);
      await collection.insertMany(parsedData);
      console.log(
        `✅ Imported ${parsedData.length} documents into ${collectionName}`
      );
    }
  }

  await client.close();
  console.log("🚀 Import complete.");
}

importData().catch(console.error);
