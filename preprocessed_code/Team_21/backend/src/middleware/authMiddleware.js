const jwt = require('jsonwebtoken');
function authenticate(req, res, next) {
try {
let token = req.cookies?.token;
if (!token && req.headers.authorization?.startsWith('Bearer ')) {
token = req.headers.authorization.split(' ')[1];
}
if (!token) {
return res.status(401).json({ message: 'Authentication required' });
}
const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
req.user = decoded;
next();
} catch (err) {
console.error('Auth error:', err.message);
return res.status(401).json({ message: 'Invalid or expired token' });
}
}
function authorizeRole(role) {
return (req, res, next) => {
if (!req.user || req.user.role !== role) {
return res.status(403).json({ message: 'Forbidden: Insufficient role' });
}
next();
};
}
module.exports = { authenticate, authorizeRole };