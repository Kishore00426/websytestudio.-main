import express from "express";
import {
  createPlans,
  getAllPlans,
  getPlanById,
  updatePlan,
  deletePlan,
} from "../controllers/plansController.js";
import { authMiddleware as authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllPlans);
router.get("/:id", getPlanById);
router.post("/", authenticate, createPlans);
router.put("/:id", authenticate, updatePlan);
router.delete("/:id", authenticate, deletePlan);

export default router;
