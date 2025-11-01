const { Worker } = require("bullmq");
const redisConnection = require("../config/redis.js");
const writeContactWebsiteJSON = require("../utils/writeContactWebsiteJSON.js");
const connectDB = require("../config/mongoose.js");
(async () => {
  try {
    // 👇 Yeh line sab se pehle execute karo
    await connectDB();
    console.log("✅ MongoDB connected successfully");
    const worker = new Worker(
      "contact-queue",
      async (job) => {
        console.log("Processing contactPage json create job:", job.id);
        await writeContactWebsiteJSON(); // yahan se connectDB() hata diya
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
    process.exit(1); // agar start me fail ho jaye to exit karo
  }
})();
