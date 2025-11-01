const { Queue } = require("bullmq");
const redisConnection = require("../config/redis");

const termPolicyPageQueue = new Queue("termpolicy-queue", {
  connection: redisConnection,
});

module.exports = termPolicyPageQueue;
