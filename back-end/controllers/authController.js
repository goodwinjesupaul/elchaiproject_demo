require("dotenv").config();
const sha256 = require("sha256");
const User = require("../models/userModel");
const { verifyAdminAccess } = require("../config/verification");
const jwt = require("jsonwebtoken");
const sendSuccess = require("../utils/sendSuccess");
const AppError = require("../utils/AppError");

// Load Login Page
const loginLoad = async (req, res) => {
  try {
    // check user is login or not
    if (req.session.user_id) {
      return res.redirect("/dashboard");
    }
    res.render("login");
  } catch (error) {
    console.log("error in loginLoad", error);
  }
};

// Load Dashboard
const loadDashboard = async (req, res) => {
  try {
    await verifyAdminAccess(req, res, async () => {
      res.render("dashboard");
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Verify User
const VerifyAdmin = async (req, res) => {
  try {
    const password = sha256.x2(req.body.password);
    const email = req.body.email;
    const AdminData = await User.findOne({
      email: email,
      password_hash: password,
    });
    if (AdminData) {
      req.session.user_id = AdminData._id;
      const token = jwt.sign(
        { _id: AdminData._id },
        process.env.SESSION_SECRET,
        {
          expiresIn: "7d",
        }
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      res.redirect("/dashboard");
    } else {
      res.render("login", { message: "Email and Passowrd not correct" });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Admin Profile
const adminProfile = async (req, res) => {
  try {
    const adminData = await User.findById(req.session.user_id);
    if (adminData) {
      res.render("profile", { admin: adminData });
    } else {
      console.log(error);
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Profile
const editProfile = async (req, res) => {
  try {
    const id = req.session.user_id;
    // console.log("filename", req.file.filename);
    if (!id) {
      req.flash("error", "User session not found");
      return res.redirect("/login");
    }

    const updateData = {
      username: req.body.username,
      phone: req.body.phone,
    };

    if (req.file) {
      updateData.image = req.file.location;
    }

    const updateProfile = await User.findByIdAndUpdate(
      { _id: id },
      { $set: updateData },
      { new: true }
    );

    if (updateProfile) {
      req.flash("success", "Profile updated successfully");
    } else {
      req.flash("error", "Failed to update profile");
    }

    res.redirect("/profile");
  } catch (error) {
    console.log(error);
    req.flash("error", "Something went wrong while updating profile");
    res.redirect("/profile");
  }
};
// Admin Logout
const logout = async (req, res) => {
  try {
    req.session.destroy();
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    res.redirect("/login");
  } catch (error) {
    console.log(error.message);
  }
};

// Change Password
const changePassword = async (req, res) => {
  try {
    res.render("changePassword");
  } catch (error) {
    console.log(error.message);
  }
};

// Reset Admin Password
const resetAdminPassword = async (req, res, next) => {
  try {
    const oldpassword = sha256.x2(req.body.oldpassword);
    const newpassword = req.body.newpassword;
    const confirmPassword = req.body.cpassword;

    const id = req.session.user_id;
    const admin = await User.findOne({ _id: id, password_hash: oldpassword });
    if (admin) {
      if (newpassword == confirmPassword) {
        const securePass = sha256.x2(newpassword);
        await User.findByIdAndUpdate(
          { _id: id },
          { $set: { password_hash: securePass } }
        );
        req.session.destroy();
        res.clearCookie("token", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
        });
        // Use global sendSuccess and JSON response for API
        return sendSuccess(
          res,
          { message: "Password updated successfully" },
          "Password updated successfully",
          200
        );
      } else {
        return next(new AppError("Confirm password not matched", 404));
      }
    } else {
      return next(new AppError("old password not matched", 404));
    }
  } catch (error) {
    return next(error);
  }
};

// View Users
const getUsers = async (req, res) => {
  try {
    await verifyAdminAccess(req, res, async () => {
      let loginData = await User.find({});
      const user = await User.find().sort({ updatedAt: -1 });
      res.render("users", { users: user, loginData: loginData });
    });
  } catch (error) {
    console.log(error.message);
  }
};

// Set User Status
const userStatus = async (req, res) => {
  const { id } = req.params;
  try {
    const status = await User.findById(id);
    if (!status) {
      return res.sendStatus(404);
    }
    status.active = !status.active;
    await status.save();
    res.redirect("/users");
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
};

module.exports = {
  loginLoad,
  loadDashboard,
  VerifyAdmin,
  logout,
  adminProfile,
  editProfile,
  changePassword,
  resetAdminPassword,
  getUsers,
  userStatus,
};
