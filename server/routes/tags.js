import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  createTag,
  getAllTags,
  getTagById,
  updateTag,
  deleteTag,
} from "../controllers/tagsController.js";

const router = Router();

router.use(authMiddleware);

router.post("/", createTag);
router.get("/", getAllTags);
router.get("/:id", getTagById);
router.put("/:id", updateTag);
router.delete("/:id", deleteTag);

export default router;
