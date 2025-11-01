// workers/generalDataWorker.js
const { Worker } = require("bullmq");
const redisConnection = require("../config/redis.js");
const writeGeneralWebsiteJSON = require("../utils/writeGeneralWebsiteJSON.js");
const connectDB = require("../config/mongoose.js");
(async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected successfully");

    const worker = new Worker(
      "general-data",
      async (job) => {
        console.log("Processing generalData JSON create job:", job.id);
        await writeGeneralWebsiteJSON();
      },
      {
        connection: redisConnection, // 👈 Use shared Redis connection
      }
    );

    worker.on("completed", (job) => {
      console.log(`Job ${job.id} completed successfully!`);
    });

    worker.on("failed", (job, err) => {
      console.error(`Job ${job.id} failed:`, err);
    });
  } catch (err) {
    console.error("❌ Worker startup failed:", err);
    process.exit(1);
  }
})();
