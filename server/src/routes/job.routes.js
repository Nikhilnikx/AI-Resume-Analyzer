import { Router } from "express";
import {
  createJob,
  listJobs,
  getJob,
  deleteJob,
  fetchJobs
} from "../controllers/job.controller.js";

import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/fetch", fetchJobs);

router.get("/", listJobs);

router.get("/:id", getJob);

router.post("/", requireAuth, createJob);

router.delete("/:id", requireAuth, deleteJob);

export default router;
