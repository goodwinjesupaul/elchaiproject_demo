// radius.js
require("dotenv").config();
const dgram = require("dgram");
const radius = require("radius");

const RADIUS_SECRET = process.env.RADIUS_SECRET || "testing123"; // Same as in your clients.conf
const RADIUS_SERVER = process.env.RADIUS_SERVER || "127.0.0.1"; // Same machine
const RADIUS_PORT = process.env.RADIUS_PORT || 1812;

// Function to send Access-Request
function sendRadiusRequest(username, password) {
  const packet = {
    code: "Access-Request",
    secret: RADIUS_SECRET,
    identifier: 0,
    attributes: [
      ["User-Name", username],
      ["User-Password", password],
    ],
  };

  const encoded = radius.encode(packet);
  const client = dgram.createSocket("udp4");

  client.send(encoded, 0, encoded.length, RADIUS_PORT, RADIUS_SERVER, (err) => {
    if (err) {
      console.error("Error sending RADIUS packet:", err);
    } else {
      console.log("RADIUS packet sent.");
    }
  });

  client.on("message", (msg) => {
    const response = radius.decode({ packet: msg, secret: RADIUS_SECRET });
    console.log("RADIUS Response Code:", response.code);
    client.close();
  });
}

module.exports = { sendRadiusRequest };
