const SMTP = require("../models/SMTPModel");
const { verifyAdminAccess } = require("../config/verification");
const authorize = require("../middleware/authorize");

// Load SMTP
const smtpLoad = async (req, res) => {
  try {
    authorize("read", "SMTP"); // Check if user has permission to read SMTP
    await verifyAdminAccess(req, res, async () => {
      const smtp = await SMTP.findOne({});
      res.render("SMTP", { smtp: smtp });
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Set SMTP
const setSMTP = async (req, res) => {
  try {
    authorize("update", "SMTP"); // Check if user has permission to update SMTP
    const smtpData = {
      host: req.body.host,
      port: req.body.port,
      email: req.body.email,
      password: req.body.password,
      encryption: req.body.encryption,
      active: req.body.active,
      sendgridkey: req.body.sendgridkey,
    };

    let smtp = await SMTP.findOne();

    if (!smtp) {
      // Create new SMTP settings if none exist
      smtp = new SMTP(smtpData);
    } else {
      // Update existing SMTP settings
      Object.assign(smtp, smtpData);
    }

    await smtp.save();
    req.flash("success", "SMTP updated");
    res.redirect("back");
  } catch (error) {
    console.log(error.message);
    req.flash("error", "Error updating SMTP settings");
    res.redirect("back");
  }
};

module.exports = { smtpLoad, setSMTP };
