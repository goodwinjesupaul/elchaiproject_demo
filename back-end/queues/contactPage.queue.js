const { Queue } = require("bullmq");
const redisConnection = require("../config/redis");

const contactPageQueue = new Queue("contact-queue", {
  connection: redisConnection,
});

module.exports = contactPageQueue;
