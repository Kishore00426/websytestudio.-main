import express from "express";
import {
  createTeamMember,
  getAllTeamMembers,
  getTeamMemberById,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teamController.js";
import { authMiddleware as authenticate } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.get("/", getAllTeamMembers);
router.get("/:id", getTeamMemberById);
router.post("/", authenticate, upload.single("image"), createTeamMember);
router.put("/:id", authenticate, upload.single("image"), updateTeamMember);
router.delete("/:id", authenticate, deleteTeamMember);

export default router;
