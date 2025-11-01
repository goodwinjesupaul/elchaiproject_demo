const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const archiver = require("archiver");
require("dotenv").config();
// === CONFIG ===
const BACKUP_BASE = "./mongo_backups";
const dbName = process.env.DB_NAME;
const DB_URI = process.env.DB_CONNECTION;

const now = new Date();
const yyyyMMdd = now.toISOString().split("T")[0]; // e.g., 2025-06-19
const timestamp = now.toISOString().replace(/[:.]/g, "-");

const backupDir = path.join(BACKUP_BASE, `backup-${timestamp}`);
const zipFile = `${backupDir}.zip`;

// === CLEAN OLD LOCAL BACKUPS (30+ days) ===
exec(
  `find ${BACKUP_BASE} -maxdepth 1 -type d -name 'backup-*' -mtime +30 -exec rm -rf {} +`,
  () => {
    console.log("🧹 Old backups (30+ days) deleted");
  }
);

// === STEP 1: Mongo Dump ===
exec(
  `mongodump --uri="${DB_URI}" --db=${dbName} --out="${backupDir}"`,
  async (err) => {
    if (err) return console.error("❌ Backup failed:", err);

    // === STEP 2: Zip the folder ===
    const output = fs.createWriteStream(zipFile);
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => {
      console.log(`✅ Zipped backup: ${zipFile}`);
      uploadToS3();
    });

    archive.on("error", (err) => console.error("❌ Zip error:", err));
    archive.pipe(output);
    archive.directory(backupDir, false);
    archive.finalize();
  }
);

// === STEP 3: S3 Upload Config ===
const s3 = new S3Client({
  region: process.env.AWS_REGION, // e.g., "eu-north-1"
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// === STEP 4: Upload to S3 (daily folder structure) ===

async function uploadToS3() {
  const bucketName = process.env.AWS_BUCKET_NAME;
  const key = `daily/${yyyyMMdd}/backup-${timestamp}.zip`;
  const fileContent = fs.readFileSync(zipFile);

  const params = {
    Bucket: bucketName,
    Key: key,
    Body: fileContent,
  };

  try {
    const data = await s3.send(new PutObjectCommand(params));
    console.log("✅ Backup uploaded to S3:", `s3://${bucketName}/${key}`);
  } catch (err) {
    console.error("❌ S3 upload failed:", err);
  }
}
