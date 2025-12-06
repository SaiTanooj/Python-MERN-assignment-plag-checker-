const { v4: uuidv4 } = require("uuid");
const generateSessionId = () => {
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let result = "VV-";
for (let i = 0; i < 6; i++) {
result += characters.charAt(Math.floor(Math.random() * characters.length));
}
return result;
};
const generateUUIDSessionId = () => {
return `VV-${uuidv4().substring(0, 8).toUpperCase()}`;
};
const isValidSessionId = (sessionId) => {
const sessionIdRegex = /^VV-[A-Z0-9]{6,8}$/;
return sessionIdRegex.test(sessionId);
};
module.exports = {
generateSessionId,
generateUUIDSessionId,
isValidSessionId,
};