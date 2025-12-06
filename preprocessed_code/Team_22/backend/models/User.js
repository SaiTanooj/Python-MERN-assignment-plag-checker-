const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
{
name: {
type: String,
required: [true, "Name is required"],
trim: true,
maxlength: [50, "Name cannot exceed 50 characters"],
},
email: {
type: String,
required: [true, "Email is required"],
unique: true,
lowercase: true,
trim: true,
match: [
/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
"Please enter a valid email",
],
},
role: {
type: String,
enum: ["instructor", "student"],
required: [true, "Role is required"],
},
isActive: {
type: Boolean,
default: true,
},
},
{
timestamps: true,
}
);
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
module.exports = mongoose.model("User", userSchema);