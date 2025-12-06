const cors = require("cors");
const corsOptions = {
origin: function (origin, callback) {
if (!origin) return callback(null, true);
if (process.env.NODE_ENV === "development") {
return callback(null, true);
}
const allowedOrigins = [
"http:
"http:
"https:
];
if (allowedOrigins.indexOf(origin) !== -1) {
callback(null, true);
} else {
callback(new Error("Not allowed by CORS"));
}
},
credentials: true,
methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
allowedHeaders: [
"Origin",
"X-Requested-With",
"Content-Type",
"Accept",
"Authorization",
"Cache-Control",
"X-Access-Token",
],
};
const configureCORS = () => {
return cors(corsOptions);
};
module.exports = {
configureCORS,
corsOptions,
};