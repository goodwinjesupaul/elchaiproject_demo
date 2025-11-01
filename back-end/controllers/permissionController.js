const Permission = require("../models/permissionModel");
const AppError = require("../utils/AppError");
const sendSuccess = require("../utils/sendSuccess");
const authorize = require("../middleware/authorize");
// Load Permission
const permissionLoad = async (req, res) => {
  try {
    authorize("create", "Permissions"); // Check if user has permission to create permission
    res.render("permission/addPermission");
  } catch (error) {
    console.log(error.message);
  }
};

// Add Permission
const addPermission = async (req, res, next) => {
  try {
    authorize("create", "Permissions"); // Check if user has permission to create permission
    // Check if a permission with the same module name already exists
    const { name, actions } = req.body;

    const existingPermission = await Permission.findOne({ module: name });
    if (existingPermission) {
      return next(
        new AppError(`Permission for module "${name}" already exists.`, 400)
      );
    }

    // Create new
    const insertData = new Permission({
      module: name,
      actions,
    });
    // Save to DB
    const saved = await insertData.save();
    // Return success

    return sendSuccess(
      res,
      saved,
      `Permission "${name}" successfully added.`,
      201
    );
  } catch (err) {
    return next(err); // Pass error to global error handler
  }
};

// View Permission
const viewPermission = async (req, res) => {
  authorize("read", "Permissions"); // Check if user has permission to view permission
  res.render("permission/viewPermission");
};

// Controller Permission List
const fetchPermissionList = async (req, res) => {
  try {
    authorize("read", "Permissions"); // Check if user has permission to view permission
    const { draw, start, length, search, order, columns } = req.query;

    const skip = Number(start) || 0;
    const limit = parseInt(length);
    const searchValue = search?.value?.trim() || "";

    const query = searchValue
      ? {
          $or: [{ module: { $regex: searchValue, $options: "i" } }],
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
    let getQuery = Permission.find(query).skip(skip).sort(sort);
    if (limit !== -1) {
      getQuery = getQuery.limit(limit);
    }

    const [queryData, recordsTotal, recordsFiltered] = await Promise.all([
      getQuery,
      Permission.countDocuments({}),
      Permission.countDocuments(query),
    ]);

    const data = queryData.map((record, index) => ({
      checkbox: `<input type="checkbox" class="row-checkbox" value="${record._id}">`,
      sr_no: skip + index + 1,
      _id: record._id,
      module: record.module,
      actions: record.actions
        .map((action) => {
          // Define badge color based on action
          let colorClass = "bg-secondary"; // default

          switch (action) {
            case "create":
              colorClass = "bg-success";
              break;
            case "read":
              colorClass = "bg-primary3";
              break;
            case "update":
              colorClass = "bg-warning text-dark";
              break;
            case "delete":
              colorClass = "bg-danger";
              break;
            case "bulk-delete":
              colorClass = "bg-danger2";
              break;
          }

          // Format text (capitalize and replace dash with space)
          const label = action
            .replace(/-/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());

          // Return badge HTML
          return `<span class="badge ${colorClass} me-1">${label}</span>`;
        })
        .join(" "),
      action: `<a href="/edit-permission?id=${record._id}" class="btn btn-sm btn-info">Edit</a>`,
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
// Edit Permission
const editPermission = async (req, res) => {
  try {
    authorize("update", "Permissions"); // Check if user has permission to update permission
    const id = req.query.id;
    const editData = await Permission.findById({ _id: id });
    if (editData) {
      res.render("permission/editPermission", { permission: editData });
    } else {
      res.render("permission/editPermission", {
        message: "Permission not added..!!*",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

// Update Permission
const updatePermission = async (req, res, next) => {
  try {
    authorize("update", "Permissions"); // Check if user has permission to update permission
    const { name, actions, id } = req.body;
    const currentRecord = await Permission.findById(id);

    if (!currentRecord) {
      return next(new AppError("Permission not found", 404));
    }
    // Prepare update object
    const updateData = {
      module: name,
      actions,
    };

    const updatedData = await Permission.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return sendSuccess(
      res,
      updatedData,
      `Permission "${updatedData.module}" successfully updated.`,
      200
    );
  } catch (err) {
    return next(err);
  }
};

// Delete Permission
const deletePermission = async (req, res, next) => {
  try {
    authorize("delete", "Permissions"); // Check if user has permission to delete permission
    // Deletion is restricted — throw error immediately
    throw new AppError("Permission deletion is restricted", 403);
  } catch (err) {
    next(err); // Forward to global error handler
  }
};

module.exports = {
  permissionLoad,
  addPermission,
  viewPermission,
  editPermission,
  updatePermission,
  deletePermission,
  fetchPermissionList,
};
