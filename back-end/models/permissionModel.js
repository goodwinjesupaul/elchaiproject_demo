const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema({
  module: { type: String, unique: true, required: true }, // e.g., 'Accounts', 'Apps'
  actions: [String], // e.g., ['create', 'read', 'update', 'delete', 'bulk-edit']
});

module.exports = mongoose.model("Permission", permissionSchema);
