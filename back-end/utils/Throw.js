const AppError = require("./AppError");

module.exports = {
  throwError(message = "Something went wrong", code = 500) {
    throw new AppError(message, code);
  },
};
