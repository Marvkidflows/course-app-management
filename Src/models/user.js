const mongoose = require("mongoose");

const userTable = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  password: { type: String },
  phone_number: { type: String },
  role: { type: String }, // Role[user/admin]
  created_at: { type: Date, default: Date.now() },
});

const model = mongoose.model("User", userTable);

module.exports = model;