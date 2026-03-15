import { Router } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import plansRouter from "./plans.js";
import worksRouter from "./works.js";
import tagsRouter from "./tags.js";
import teamRouter from "./team.js";
import userRouter from "./users.js";

const router = Router();

router.use(healthRouter);
router.use(authRouter);
router.use("/plans", plansRouter);
router.use("/works", worksRouter);
router.use("/tags", tagsRouter);
router.use("/team", teamRouter);
router.use("/users", userRouter);

export default router;
