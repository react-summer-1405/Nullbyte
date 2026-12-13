
import express from "express";
import multer from "multer";

import { chatController } from "../controllers/chatController.js";
import { transcribeController } from "../controllers/transcribeController.js";
import { imageController } from "../controllers/imageController.js";
import { learningProfileController } from "../controllers/learningProfileController.js";

import { courseComparisonController } from "../controllers/courseComparisonController.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.post("/", chatController);

router.post("/learning-profile", learningProfileController);

router.post(
  "/transcribe",
  upload.single("audio"),
  transcribeController,
);

router.post(
  "/image",
  upload.single("image"),
  imageController,
);

router.post("/course-comparison", courseComparisonController);

export default router;
