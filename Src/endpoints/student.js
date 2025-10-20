const students = require('../Data/students')
const express = require('express')

const app = express.Router()

// 🏠 Default route
app.get("/", (req, res) => {
  res.send("<h1>Welcome to the Users API 🚀</h1>");
});

// 📋 Get all users
app.get("/users", (req, res) => {
  res.json({
    status: "success",
    data: Users,
  });
});

// 🔍 Get single user by ID
app.get("/users/:user_id", (req, res) => {
  const id = Number(req.params.user_id);
  const user = Users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
    });
  }

  res.json({
    status: "success",
    data: user,
  });
});

// ➕ Create user
app.post("/users", (req, res) => {
  const { username, gmail, password } = req.body;

  if (!username || !gmail || !password) {
    return res.status(400).json({
      status: "error",
      message: "Please fill in all fields",
    });
  }

  const lastUser = Users[Users.length - 1];
  const newUser = {
    id: lastUser ? lastUser.id + 1 : 1,
    username,
    gmail,
    password,
  };

  Users.push(newUser);

  res.status(201).json({
    status: "success",
    message: "New user added successfully",
    data: newUser,
  });
});

// ✏️ Update user
app.put("/users/:user_id", (req, res) => {
  const id = Number(req.params.user_id);
  const userIndex = Users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
    });
  }

  const { username, gmail, password } = req.body;

  if (!username || !gmail || !password) {
    return res.status(400).json({
      status: "error",
      message: "Please provide all fields",
    });
  }

  Users[userIndex] = { id, username, gmail, password };

  res.json({
    status: "success",
    message: "User updated successfully",
    data: Users[userIndex],
  });
});

// ❌ Delete user
app.delete("/users/:user_id", (req, res) => {
  const id = Number(req.params.user_id);
  const userIndex = Users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      status: "error",
      message: "User not found",
    });
  }

  const deletedUser = Users.splice(userIndex, 1);

  res.json({
    status: "success",
    message: "User deleted successfully",
    data: deletedUser[0],
  });
});

module.exports=app