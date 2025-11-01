const Role = require("../models/roleModel");
const User = require("../models/userModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
const sha256 = require("sha256");
// Load User
const userLoad = async (req, res) => {
  try {
    authorize("create", "Users"); // Check if user has permission to create user
    res.render("user/addUser");
  } catch (error) {
    console.log(error.message);
  }
};

// Add User
const addUser = async (req, res, next) => {
  try {
    authorize("create", "Users"); // Check if user has permission to create user
    // Check if a user with the same module name already exists
    const { fullname, phone, email, username, password, is_verified, active } =
      req.body;

    const existingUser = await User.findOne({});
    if (existingUser) {
      if (existingUser.username === username) {
        return next(
          new AppError(`User this "${username}" already exists.`, 400)
        );
      } else if (existingUser.email === email) {
        return next(new AppError(`User this "${email}" already exists.`, 400));
      }
    }
    const password_hash = sha256.x2(password);
    // Create new
    const insertData = new User({
      fullname,
      phone,
      email,
      image: req.file?.location, // optional chaining
      username,
      password,
      password_hash,
      is_verified,
      active,
    });
    // Save to DB
    const saved = await insertData.save();
    // Return success

    return sendSuccess(
      res,
      saved,
      `User "${fullname}" successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View User
const viewUser = async (req, res) => {
  authorize("read", "Users"); // Check if user has permission to view user
  res.render("user/viewUser");
};

// Controller User List
const fetchUserList = async (req, res) => {
  try {
    authorize("read", "Users"); // Check if user has permission to view user
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [{ fullname: { $regex: searchValue, $options: "i" } }],
        }
      : {};

    // Sorting
    let sort = { createdAt: -1 };
    if (order?.length && columns?.length) {
      const orderCol = order[0].column;
      const orderDir = order[0].dir;
      const orderBy = columns[orderCol]?.data;
      if (orderBy) {
        sort = { [orderBy]: orderDir === "asc" ? 1 : -1 };
      }
    }

    // Query with optional limit
    let getQuery = User.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      getQuery = getQuery.limit(limit);
    }

    const [queryData, recordsTotal, recordsFiltered] = await Promise.all([
      getQuery,
      User.countDocuments({}),
      User.countDocuments(query),
    ]);

    const data = queryData.map((record, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${record._id}">`,
      sr_no: skip + index + 1,
      _id: record._id,
      fullname: record.fullname,
      image: `<img src="${record.image}" width="60" height="60" class=""border-r>`,
      email: record.email,
      username: record.username,
      is_verified: record.is_verified,
      is_active: record.is_active,
      action:
        req.ability && req.ability.can("update", "Users")
          ? `<a href="/edit-user?id=${record._id}" class="btn btn-sm btn-info">Edit</a>
             <button class="btn btn-sm btn-warning ms-1" onclick="assignRole('${record._id}', '${record.fullname}')">
               <i class="ki-duotone ki-user-tick fs-2">
                 <span class="path1"></span>
                 <span class="path2"></span>
               </i>
             </button>`
          : "Permission denied",
    }));

    res.json({
      draw: Number(draw) || 1,
      recordsTotal,
      recordsFiltered,
      data,
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
// Edit User
const editUser = async (req, res) => {
  try {
    authorize("update", "Users"); // Check if user has permission to update user
    const id = req.query.id;
    const editData = await User.findById({ _id: id });
    if (editData) {
      res.render("user/editUser", { user: editData });
    } else {
      res.render("user/editUser", {
        message: "User not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update User
const updateUser = async (req, res, next) => {
  try {
    authorize("update", "Users"); // Check if user has permission to update user
    const { fullname, phone, email, username, password, id } = req.body;
    const currentRecord = await User.findById(id);

    if (!currentRecord) {
      return next(new AppError("User not found", 404));
    }
    // Prepare update object
    const updateData = {
      fullname,
      phone,
      email,
      username,
      password,
    };
    // Just replace the URL directly from multer (S3/Spaces)
    if (req.file?.location) {
      updateData.image = req.file.location;
    }
    const updatedData = await User.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return sendSuccess(
      res,
      updatedData,
      `User "${updatedData.fullname}" successfully updated.`,
      200
    );
  } catch (err) {
    return next(err);
  }
};
// Set User Verified Status
const toggleUserVerified = async (req, res, next) => {
  try {
    authorize("update", "Users"); // Check if user has permission to update user
    const { is_verified } = req.body;
    const dataId = req.params.id;

    const user = await User.findByIdAndUpdate(
      dataId,
      { is_verified: is_verified == 1 ? 1 : 0 },
      { new: true }
    );

    if (!user) {
      return next(new AppError("User not found", 404)); // 🔁 Send to error handler
    }

    const statusText = user.is_verified == 1 ? "Verified" : "Unverified";

    return sendSuccess(
      res,
      null,
      `User "${user.fullname}" is now ${statusText}.`
    );
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};
// Set User active Status
const toggleUserActive = async (req, res, next) => {
  try {
    authorize("update", "Users"); // Check if user has permission to update user
    const { is_active } = req.body;
    const dataId = req.params.id;

    const user = await User.findByIdAndUpdate(
      dataId,
      { is_active: is_active == 1 ? 1 : 0 },
      { new: true }
    );

    if (!user) {
      return next(new AppError("User not found", 404)); // 🔁 Send to error handler
    }

    const statusText = user.is_active == 1 ? "Active" : "Deactive";

    return sendSuccess(
      res,
      null,
      `User "${user.fullname}" is now ${statusText}.`
    );
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};
// Delete User
const deleteUser = async (req, res, next) => {
  try {
    authorize("delete", "Users"); // Check if user has permission to delete user
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("User IDs are required", 400);
    }
    const result = await User.deleteMany({ _id: { $in: ids } });
    if (result.deletedCount === 0) {
      throw new AppError("No user found to delete", 404);
    }
    return sendSuccess(res, "Users deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};
// Assign Role to User
const assignRoleToUser = async (req, res, next) => {
  try {
    authorize("update", "Users"); // Check if user has permission to update user
    const { roleId } = req.body;
    const userId = req.params.id;

    if (!roleId) {
      throw new AppError("Role ID is required", 400);
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    // Check if role exists
    const role = await Role.findById(roleId);
    if (!role) {
      throw new AppError("Role not found", 404);
    }

    // Update user with new role
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role: roleId },
      { new: true }
    );

    return sendSuccess(
      res,
      null,
      `Role "${role.name}" has been assigned to user "${updatedUser.fullname}" successfully.`
    );
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};
// Get current role of user
const getCurrentRole = async (req, res, next) => {
  try {
    authorize("read", "Users"); // Check if user has permission to read user
    const userId = req.params.id;
    const user = await User.findById(userId).populate("role");

    if (!user) {
      throw new AppError("User not found", 404);
    }
    return sendSuccess(res, user.role, "Current role fetched successfully");
  } catch (error) {
    next(error); // 🔁 Forward to errorHandler
  }
};

module.exports = {
  userLoad,
  addUser,
  viewUser,
  editUser,
  updateUser,
  deleteUser,
  fetchUserList,
  toggleUserVerified,
  toggleUserActive,
  assignRoleToUser,
  getCurrentRole,
};
