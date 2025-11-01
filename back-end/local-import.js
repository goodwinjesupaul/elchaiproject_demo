const { exec } = require("child_process");
const path = require("path");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.DB_CONNECTION;
const dbName = "theuniverseeye";
const archivePath = path.join(
  __dirname,
  "backup",
  "backup-theuniverseeye-2025-08-01T17-02-44-771Z.archive"
);

// Drop all collections before restore
async function dropAllCollections() {
  const client = new MongoClient(uri);
  try {
    console.log("🧹 Dropping existing collections...");
    await client.connect();
    const db = client.db(dbName);
    const collections = await db.collections();
    for (const collection of collections) {
      await collection.drop();
      console.log(`❌ Dropped collection: ${collection.collectionName}`);
    }
    console.log("✅ All collections dropped.");
  } catch (err) {
    console.error("⚠️ Error while dropping collections:", err.message);
  } finally {
    await client.close();
  }
}

async function restoreDatabase() {
  await dropAllCollections();

  const command = `mongorestore --uri="${uri}" --archive="${archivePath}" --nsFrom="${dbName}.*" --nsTo="${dbName}.*"`;

  console.log("⚙️ Restoring backup...");
  exec(command, { maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {
    if (error) return console.error("❌ Restore error:", error.message);
    if (stderr) console.warn("⚠️ Restore warnings:", stderr);
    console.log("✅ Restore completed into DB:", dbName);
  });
}

restoreDatabase();
