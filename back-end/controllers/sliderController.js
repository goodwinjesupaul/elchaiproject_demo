require("dotenv").config();
const fs = require("fs");
const path = require("path");
const userimages = path.join("./public/assets/userImages/");
const Slider = require("../models/sliderModel");
const languages = require("../config/languages");
const { verifyAdminAccess } = require("../config/verification");
const authorize = require("../middleware/authorize");

// Load Slide
const slideLoad = async (req, res) => {
  try {
    authorize("create", "Sliders"); // Check if user has permission to create slider
    res.render("addSlider", { languages: languages });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Slide
const addSlide = async (req, res) => {
  try {
    authorize("create", "Sliders"); // Check if user has permission to create slider
    const requiredFields = [
      "sectionOne",
      "sectionTwo",
      "sectionThree",
      "buttonOne",
      "buttonTwo",
    ];

    // Create language object for each field
    const sliderData = {};
    requiredFields.forEach((field) => {
      sliderData[field] = {};
      languages.forEach((lang) => {
        const key = `${field}[${lang}]`;
        if (req.body[field] && req.body[field][lang]) {
          sliderData[field][lang] = req.body[field][lang];
        } else {
          sliderData[field][lang] = "";
        }
      });
    });

    // Handle image upload
    if (!req.file) {
      req.flash("error", "Image is required.");
      return res.redirect("back");
    }

    sliderData.image = req.file.location;

    const newSlide = new Slider(sliderData);
    await newSlide.save();

    req.flash("success", "Slider added successfully");
    return res.redirect("/view-sliders");
  } catch (error) {
    console.error("Error adding slide:", error);
    req.flash("error", "An error occurred while adding the slide");
    return res.redirect("back");
  }
};

// View Slide
const viewSlide = async (req, res) => {
  try {
    authorize("read", "Sliders"); // Check if user has permission to view slider
    await verifyAdminAccess(req, res, async () => {
      let loginData = await User.findById({ _id: req.session.user_id });
      const allSliders = await Slider.find({}).sort({ updatedAt: -1 });
      if (allSliders) {
        res.render("slider", { sliders: allSliders, loginData: loginData });
      } else {
        console.log(error.message);
      }
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Edit Slider
const editSlider = async (req, res) => {
  try {
    authorize("update", "Sliders"); // Check if user has permission to update slider
    const firstSlider = await Slider.findOne(); // gets the first document
    //const languages = ['en', 'ur', 'fr', 'ar'];

    if (firstSlider) {
      res.render("editSlider", { slider: firstSlider, languages });
    } else {
      res.render("editSlider", { message: "No slider found..!!", languages });
    }
  } catch (error) {
    console.log(error.message);
    res.render("editSlider", {
      message: "Error fetching slider",
      languages: ["en", "ur", "fr", "ar"],
    });
  }
};

// Update slider
const UpdateSlider = async (req, res) => {
  try {
    authorize("update", "Sliders"); // Check if user has permission to update slider
    const id = req.body.id;
    const currentSlider = await Slider.findById(id);

    if (!currentSlider) {
      req.flash("error", "Slider not found");
      return res.redirect("back");
    }

    // req.body.sectionOne, sectionTwo etc. are objects like { en: 'text', ur: 'text', ... }
    // So we can just assign them directly.

    const updateData = {
      sectionOne: req.body.sectionOne || {},
      sectionTwo: req.body.sectionTwo || {},
      sectionThree: req.body.sectionThree || {},
      buttonOne: req.body.buttonOne || {},
      buttonTwo: req.body.buttonTwo || {},
    };

    // Handle image update if new file uploaded
    if (req.file) {
      // Delete old image if exists
      if (
        currentSlider.image &&
        fs.existsSync(path.join(userimages, currentSlider.image))
      ) {
        fs.unlinkSync(path.join(userimages, currentSlider.image));
      }
      updateData.image = req.file.location;
    }

    await Slider.findByIdAndUpdate(id, { $set: updateData }, { new: true });

    req.flash("success", "Slider updated successfully");
    return res.redirect("/edit-slider");
  } catch (error) {
    console.error("Error updating slider:", error);
    req.flash("error", "An error occurred while updating the slider");
    return res.redirect("back");
  }
};

// Delete Slider
const deleteSlider = async (req, res) => {
  try {
    authorize("delete", "Sliders"); // Check if user has permission to delete slider
    const id = req.query.id;
    const currentSlider = await Slider.findById(id);
    if (currentSlider) {
      if (fs.existsSync(userimages + currentSlider.image)) {
        fs.unlinkSync(userimages + currentSlider.image);
      }
    }
    const delSlider = await Slider.deleteOne({ _id: id });
    res.redirect("/view-sliders");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = {
  viewSlide,
  addSlide,
  slideLoad,
  editSlider,
  UpdateSlider,
  deleteSlider,
};
