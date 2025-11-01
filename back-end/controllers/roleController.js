const Permission = require("../models/permissionModel");
const Role = require("../models/roleModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");

// Load Role
const roleLoad = async (req, res) => {
  try {
    authorize("create", "Roles"); // Check if user has permission to create role
    const allPermission = await Permission.find({}).sort({ updatedAt: -1 });

    res.render("role/addRole", { permissions: allPermission });
  } catch (error) {
    console.log(error.message);
  }
};

// Add Role
const addRole = async (req, res, next) => {
  try {
    authorize("create", "Roles"); // Check if user has permission to create role
    const { name, permissions } = req.body;
    let rolePermissions = [];

    if (permissions && typeof permissions === "object") {
      for (const module in permissions) {
        const actions = permissions[module];
        if (Array.isArray(actions)) {
          const perms = await Permission.find({
            module,
            actions: { $in: actions },
          }).lean();
          perms.forEach((perm) => {
            rolePermissions.push({
              permission: perm._id,
              module: perm.module,
              actions: actions.filter((act) => perm.actions.includes(act)),
            });
          });
        }
      }
    }

    const insertData = new Role({ name, permissions: rolePermissions });
    const saved = await insertData.save();
    return sendSuccess(res, saved, `Role "${name}" added.`, 201);
  } catch (err) {
    return next(err);
  }
};

// View Role
const viewRole = async (req, res) => {
  authorize("read", "Roles"); // Check if user has permission to view role
  res.render("role/viewRole");
};

// Controller Role List
const fetchRoleList = async (req, res) => {
  try {
    authorize("read", "Roles"); // Check if user has permission to view role
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [{ name: { $regex: searchValue, $options: "i" } }],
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
    let getQuery = Role.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      getQuery = getQuery.limit(limit);
    }
    const [queryData, recordsTotal, recordsFiltered] = await Promise.all([
      getQuery,
      Role.countDocuments({}),
      Role.countDocuments(query),
    ]);

    const data = queryData.map((record, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${record._id}">`,
      sr_no: skip + index + 1,
      _id: record._id,
      role: record.name,
      action: `<a href="/edit-role?id=${record._id}" class="btn btn-sm btn-info">Edit</a>`,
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
// Edit Role
const editRole = async (req, res) => {
  try {
    authorize("update", "Roles"); // Check if user has permission to update role
    const id = req.query.id;
    const allPermission = await Permission.find({}).sort({ updatedAt: -1 });
    const editData = await Role.findById({ _id: id });
    if (editData) {
      res.render("role/editRole", {
        role: editData,
        permissions: allPermission,
      });
    } else {
      res.render("role/editRole", {
        message: "Role not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Role
const updateRole = async (req, res, next) => {
  try {
    authorize("update", "Roles"); // Check if user has permission to update role
    const { name, permissions, id } = req.body;
    const currentRecord = await Role.findById(id);

    if (!currentRecord) return next(new AppError("Role not found", 404));

    let rolePermissions = [];
    if (permissions && typeof permissions === "object") {
      for (const module in permissions) {
        const actions = permissions[module];
        if (Array.isArray(actions)) {
          const perms = await Permission.find({
            module,
            actions: { $in: actions },
          }).lean();
          perms.forEach((perm) => {
            rolePermissions.push({
              permission: perm._id,
              module: perm.module,
              actions: actions.filter((act) => perm.actions.includes(act)),
            });
          });
        }
      }
    }

    const updatedData = await Role.findByIdAndUpdate(
      id,
      { name, permissions: rolePermissions },
      { new: true }
    );

    return sendSuccess(
      res,
      updatedData,
      `Role "${updatedData.name}" updated.`,
      200
    );
  } catch (err) {
    return next(err);
  }
};

// Delete Role
const deleteRole = async (req, res, next) => {
  try {
    authorize("delete", "Roles"); // Check if user has permission to delete role
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      throw new AppError("Role IDs are required", 400);
    }
    const result = await Role.deleteMany({ _id: { $in: ids } });
    if (result.deletedCount === 0) {
      throw new AppError("No role found to delete", 404);
    }
    return sendSuccess(res, "Roles deleted successfully", {
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err); // 🔁 Forward to error middleware
  }
};

module.exports = {
  roleLoad,
  addRole,
  viewRole,
  editRole,
  updateRole,
  deleteRole,
  fetchRoleList,
};
