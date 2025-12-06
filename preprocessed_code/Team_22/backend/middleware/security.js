const rateLimit = require("express-rate-limit");
const { HTTP_STATUS } = require("../utils/constants");
const questionRateLimit = rateLimit({
windowMs: 60 * 1000,
max: 5,
message: {
success: false,
message:
"Too many questions posted. Please wait before posting another question.",
},
standardHeaders: true,
legacyHeaders: false,
keyGenerator: (req) => {
return `${req.ip}-${req.body.studentName || "unknown"}`;
},
});
const apiRateLimit = rateLimit({
windowMs: 15 * 60 * 1000,
max: 500,
message: {
success: false,
message: "Too many requests from this IP. Please try again later.",
},
standardHeaders: true,
legacyHeaders: false,
});
const sessionRateLimit = rateLimit({
windowMs: 60 * 1000,
max: 3,
message: {
success: false,
message:
"Too many session creation attempts. Please wait before creating another session.",
},
standardHeaders: true,
legacyHeaders: false,
});
const securityHeaders = (req, res, next) => {
res.setHeader("X-Frame-Options", "DENY");
res.setHeader("X-Content-Type-Options", "nosniff");
res.setHeader("X-XSS-Protection", "1; mode=block");
res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
next();
};
const requestLogger = (req, res, next) => {
const start = Date.now();
res.on("finish", () => {
const duration = Date.now() - start;
const logMessage = `${new Date().toISOString()} - ${req.method} ${
req.originalUrl
} - ${res.statusCode} - ${duration}ms`;
if (res.statusCode >= 400) {
console.error(logMessage);
} else {
console.log(logMessage);
}
});
next();
};
module.exports = {
questionRateLimit,
apiRateLimit,
sessionRateLimit,
securityHeaders,
requestLogger,
};