import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.middleware.js";
import {
  uploadResume,
  analyzeAgainstJob,
  listResumes,
  getResume,
  getRecommendations,
} from "../controllers/resume.controller.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

const router = Router();

router.use(requireAuth);

router.post("/upload", upload.single("resume"), uploadResume);
router.post("/:id/analyze", analyzeAgainstJob);
router.get("/:id/recommendations", getRecommendations);
router.get("/:id", getResume);
router.get("/", listResumes);

export default router;
