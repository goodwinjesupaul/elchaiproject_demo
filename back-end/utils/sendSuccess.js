const sendSuccess = (res, data = {}, message = "Success", statusCode = 200) => {
  return res.status(statusCode).json({
    status: "success",
    message: typeof data === "string" ? data : message,
    statusCode,
    ...(typeof data === "string" ? {} : { data }), // Only include `data` key if it's an object/array
  });
};

module.exports = sendSuccess;
