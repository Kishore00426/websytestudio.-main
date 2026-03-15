import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }

  const loginUsername = username.toLowerCase();
  const developer = await User.findOne({ username: loginUsername });
  
  if (!developer) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const valid = await developer.comparePassword(password);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const secret = process.env.JWT_SECRET;
  const token = jwt.sign({ id: developer._id }, secret, { expiresIn: "7d" });

  res.json({ token, username: developer.username, message: "Login successful" });
}
