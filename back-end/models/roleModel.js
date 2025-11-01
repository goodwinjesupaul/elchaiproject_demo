const mongoose = require("mongoose");
const roleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  permissions: [
    {
      permission: { type: mongoose.Schema.Types.ObjectId, ref: "Permission" },
      module: { type: String, required: true },
      actions: [String], // Store allowed actions for this permission
    },
  ],
});

module.exports = mongoose.model("Role", roleSchema);
