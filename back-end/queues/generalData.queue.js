const { Queue } = require("bullmq");
const redisConnection = require("../config/redis");

const generalDataQueue = new Queue("general-data", {
  connection: redisConnection,
});

module.exports = generalDataQueue;
