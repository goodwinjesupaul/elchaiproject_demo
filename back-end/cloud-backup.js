const { MongoClient } = require("mongodb");
const fs = require("fs");
const path = require("path");
const uri = process.env.DB_CONNECTION;
const backupDir = "./backup";
const backupName = `backup-${new Date().toISOString()}.json`;

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir);
}

async function backup() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db();
    const collections = await db.listCollections().toArray();
    for (let coll of collections) {
      const data = await db.collection(coll.name).find().toArray();
      fs.writeFileSync(
        `${backupDir}/${coll.name}-${backupName}`,
        JSON.stringify(data, null, 2)
      );
    }
    console.log(`Backup saved in ${backupDir}`);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

backup();
