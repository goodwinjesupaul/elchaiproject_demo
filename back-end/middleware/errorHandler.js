const AppError = require("../utils/AppError");

const errorHandler = (err, req, res, next) => {
  console.error("Error Log:", err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors = [];

  // Express-validator
  if (Array.isArray(err.errors) && err.errors[0]?.msg) {
    errors = err.errors.map((e) => ({
      type: e.type || "field",
      msg: e.msg,
      path: e.path,
      location: e.location,
    }));
    return res.status(400).json({
      status: "fail",
      message: "Validation error",
      statusCode: 400,
      errors,
    });
  }

  // Mongoose CastError
  if (err.name === "CastError") {
    message = `Invalid ${err.path}: ${err.value}`;
    statusCode = 400;
    errors.push({ path: err.path, msg: message });
  }

  // Duplicate Key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    message = `Duplicate field: ${field} = '${value}' already exists.`;
    statusCode = 400;
    errors.push({ path: field, msg: message });
  }

  // Multer error
  if (err.name === "MulterError") {
    message = `Multer error: ${err.message}`;
    statusCode = 400;
    errors.push({ msg: message });
  }

  // JSON parse error
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    message = "Invalid JSON body";
    statusCode = 400;
    errors.push({ msg: message });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    message = "Invalid token. Please login again.";
    statusCode = 401;
    errors.push({ msg: message });
  }

  if (err.name === "TokenExpiredError") {
    message = "Your token has expired. Please login again.";
    statusCode = 401;
    errors.push({ msg: message });
  }

  // AppError
  if (err instanceof AppError && err.isOperational) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // Final fallback
  return res.status(statusCode).json({
    status: "error",
    message,
    statusCode,
    ...(errors.length > 0 ? { errors } : {}),
  });
};

module.exports = errorHandler;
