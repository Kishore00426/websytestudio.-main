import { User } from "../models/User.js";

export async function getUsers(req, res) {
  try {
    const users = await User.find({}, "username createdAt");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
}

export async function createUser(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }

  try {
    const existingUser = await User.findOne({ username: username.toLowerCase() });
    if (existingUser) {
      res.status(400).json({ error: "User already exists" });
      return;
    }

    const newUser = new User({ username, password });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to create user" });
  }
}

export async function deleteUser(req, res) {
  const { id } = req.params;
  try {
    const userToDelete = await User.findById(id);
    if (!userToDelete) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    if (userToDelete.username === "devlooper") {
      res.status(403).json({ error: "Root admin cannot be deleted" });
      return;
    }

    await User.findByIdAndDelete(id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete user" });
  }
}
