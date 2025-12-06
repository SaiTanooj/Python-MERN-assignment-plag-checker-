const mongoose = require('mongoose'); const dotenv = require('dotenv'); dotenv.config();
const User = require('./models/User'); const bcrypt = require('bcryptjs');
async function seed(){ await mongoose.connect(process.env.MONGO_URI || 'mongodb: