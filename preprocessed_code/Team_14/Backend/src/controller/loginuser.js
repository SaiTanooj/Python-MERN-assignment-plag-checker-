import User from "../models/user.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const loginuser = async (req, res) => {
try {
const { email, password } = req.body;
const existingUser = await User.findOne({ email: email });
if (!existingUser) {
return res.status(401).json({ error: "Invalid credentials" });
}
const isPasswordCorrect = await bcrypt.compare(password, existingUser.password);
if (!isPasswordCorrect) {
return res.status(401).json({ error: "Invalid credentials" });
}
if (!existingUser.isVerified) {
return res.status(403).json({ error: "Account not verified. Please verify your account first." });
}
const payload = {
id: existingUser._id,
email: existingUser.email,
role: existingUser.role
};
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });
return res.status(200).json({
message: "User logged in successfully",
token: token,
user: {
name: existingUser.name,
email: existingUser.email,
role: existingUser.role
}
});
} catch (error) {
console.error("Login error:", error);
res.status(500).json({ error: "An internal server error occurred." });
}
};
export default loginuser;