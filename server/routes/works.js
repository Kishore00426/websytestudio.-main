import { Router } from "express";
import { authMiddleware as authenticate } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/upload.js";
import {
  createWork,
  getAllWorks,
  getWorkById,
  updateWork,
  deleteWork,
} from "../controllers/worksController.js";

const router = Router();

router.get("/", getAllWorks);
router.get("/:id", getWorkById);
router.post("/", authenticate, upload.single("image"), createWork);
router.put("/:id", authenticate, upload.single("image"), updateWork);
router.delete("/:id", authenticate, deleteWork);

export default router;
