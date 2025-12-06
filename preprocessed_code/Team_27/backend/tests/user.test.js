const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const app = require("../src/app");
const Participant = require("../src/models/Participant");
let userToken;
beforeAll(async () => {
await mongoose.connect("mongodb:
await Participant.deleteMany({});
const passwordHash = await bcrypt.hash("password123", 10);
await Participant.create({
id: "prof001",
name: "Professor Test",
email: "professor@test.com",
passwordHash,
role: "instructor",
courses: [{ courseName: "Advanced Algorithms", enrolled: true, isInstructor: true }]
});
const loginResponse = await request(app)
.post("/api/auth/login")
.send({ email: "professor@test.com", password: "password123" });
userToken = loginResponse.body.token;
});
afterAll(async () => {
await mongoose.disconnect();
});
describe("User Profile API", () => {
test("Should fetch the profile of the currently logged-in user", async () => {
const res = await request(app)
.get("/api/users/me")
.set("Authorization", `Bearer ${userToken}`);
expect(res.status).toBe(200);
expect(res.body).toHaveProperty("id", "prof001");
expect(res.body).toHaveProperty("name", "Professor Test");
expect(res.body).toHaveProperty("email", "professor@test.com");
expect(res.body).toHaveProperty("role", "instructor");
expect(res.body.courses).toBeInstanceOf(Array);
expect(res.body.courses.length).toBe(1);
expect(res.body.courses[0]).toHaveProperty("courseName", "Advanced Algorithms");
expect(res.body.courses[0]).toHaveProperty("isInstructor", true);
expect(res.body).not.toHaveProperty("passwordHash");
});
test("Should return 401 Unauthorized if no token is provided", async () => {
const res = await request(app).get("/api/users/me");
expect(res.status).toBe(401);
});
});