const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const uri = process.env.DB_CONNECTION;
const db = process.env.DB_NAME;
const backupDir = path.join(__dirname, "backup");
const fileName = `backup-${db}-${new Date()
  .toISOString()
  .replace(/[:.]/g, "-")}.archive`;
const filePath = path.join(backupDir, fileName);

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir);
}

const command = `mongodump --uri="${uri}" --archive="${filePath}"`;

console.log("⚙️ Exporting...");
exec(command, (error, stdout, stderr) => {
  if (error) return console.error("❌ Export error:", error.message);
  console.log("✅ Backup completed:", filePath);
});
