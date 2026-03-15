import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { User } from "../models/User.js";
import { getUsers, createUser, deleteUser } from "../controllers/userController.js";

const router = Router();

// Middleware to ensure ONLY devlooper can access these routes
async function adminOnly(req, res, next) {
  try {
    const user = await User.findById(req.developerId);
    if (!user || user.username !== "devlooper") {
      return res.status(403).json({ error: "Access denied. Admin privileges required." });
    }
    next();
  } catch (err) {
    res.status(500).json({ error: "Internal server error during authorization" });
  }
}

router.use(authMiddleware);
router.use(adminOnly);

router.get("/", getUsers);
router.post("/", createUser);
router.delete("/:id", deleteUser);

export default router;
