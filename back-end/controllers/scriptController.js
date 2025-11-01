const Script = require("../models/scriptModel");
const generalDataQueue = require("../queues/generalData.queue");
const { verifyAdminAccess } = require("../config/verification");
const authorize = require("../middleware/authorize");
// Load Script
const scriptLoad = async (req, res) => {
  try {
    authorize("create", "Scripts"); // Check if user has permission to create script
    await verifyAdminAccess(req, res, async () => {
      const script = await Script.findOne({});
      res.render("script", { scripts: script });
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Script Content
const addScripts = async (req, res) => {
  try {
    authorize("create", "Scripts"); // Check if user has permission to create script
    const scriptData = {
      googleanalytics: req.body.googleanalytics,
      googletag: req.body.googletag,
      facebooktag: req.body.facebooktag,
    };
    // You can either insert a new document or update the existing one
    const existing = await Script.findOne();
    if (existing) {
      await Script.findByIdAndUpdate(existing._id, scriptData);
    } else {
      await Script.create(scriptData);
    }
    req.flash("success", "Script updated successfully");
    generalDataQueue.add("createJson", {}, { delay: 10000 });
    res.redirect("/add-script");
  } catch (error) {
    console.log(error.message);
    req.flash("error", "Error updating script");
    res.redirect("back");
  }
};

module.exports = {
  scriptLoad,
  addScripts,
};
