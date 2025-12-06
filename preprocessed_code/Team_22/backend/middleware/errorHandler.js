const { HTTP_STATUS } = require("../utils/constants");
const errorHandler = (err, req, res, next) => {
let error = { ...err };
error.message = err.message;
console.error("Error:", err);
if (err.name === "CastError") {
const message = "Invalid ID format";
error = { message, statusCode: HTTP_STATUS.BAD_REQUEST };
}
if (err.code === 11000) {
const field = Object.keys(err.keyValue)[0];
const message = `Duplicate value for ${field}`;
error = { message, statusCode: HTTP_STATUS.CONFLICT };
}
if (err.name === "ValidationError") {
const message = Object.values(err.errors)
.map((val) => val.message)
.join(", ");
error = { message, statusCode: HTTP_STATUS.BAD_REQUEST };
}
if (err.name === "JsonWebTokenError") {
const message = "Invalid token";
error = { message, statusCode: HTTP_STATUS.UNAUTHORIZED };
}
if (err.name === "TokenExpiredError") {
const message = "Token expired";
error = { message, statusCode: HTTP_STATUS.UNAUTHORIZED };
}
res.status(error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
success: false,
message: error.message || "Server Error",
...(process.env.NODE_ENV === "development" && { stack: err.stack }),
});
};
const asyncHandler = (fn) => (req, res, next) => {
Promise.resolve(fn(req, res, next)).catch(next);
};
const notFound = (req, res, next) => {
const error = new Error(`Route not found - ${req.originalUrl}`);
res.status(HTTP_STATUS.NOT_FOUND).json({
success: false,
message: error.message,
});
};
module.exports = {
errorHandler,
asyncHandler,
notFound,
};