import { z } from 'zod';
export const validate = (schema, property = 'body') => {
return (req, res, next) => {
try {
const dataToValidate = req[property];
schema.parse(dataToValidate);
next();
} catch (error) {
if (error instanceof z.ZodError) {
const errors = error.errors.map(err => ({
field: err.path.join('.'),
message: err.message,
value: err.input
}));
return res.status(400).json({
error: 'Validation failed',
details: errors
});
}
console.error('Validation middleware error:', error);
return res.status(500).json({ error: 'Validation error' });
}
};
};
export const errorHandler = (err, req, res, next) => {
console.error('Error:', err);
if (err.name === 'ValidationError') {
const errors = Object.values(err.errors).map(error => ({
field: error.path,
message: error.message
}));
return res.status(400).json({
error: 'Validation failed',
details: errors
});
}
if (err.code === 11000) {
const field = Object.keys(err.keyValue)[0];
return res.status(400).json({
error: `Duplicate value for field: ${field}`
});
}
if (err.name === 'JsonWebTokenError') {
return res.status(401).json({ error: 'Invalid token' });
}
if (err.name === 'TokenExpiredError') {
return res.status(401).json({ error: 'Token expired' });
}
res.status(err.status || 500).json({
error: err.message || 'Internal server error'
});
};