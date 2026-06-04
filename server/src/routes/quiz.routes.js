import express from "express";
import {
  getQuizzesByTech,
  getQuizById,
  createQuiz,
  submitQuiz,
  getCreatorQuizzes,
  deleteQuiz,
} from "../controller/quiz.controller.js";

import { protect, creatorOnly } from "../middleware/auth.middleware.js";
 
const router = express.Router();

// Static routes must be registered before "/:id".
router.get("/creator/me", protect, creatorOnly, getCreatorQuizzes);

router.get("/", getQuizzesByTech);
router.get("/:id", getQuizById);

// creator quiz create 
router.post("/", protect, creatorOnly, createQuiz);
 
// quiz submit (any logged-in user)
router.post("/submit", protect, submitQuiz);

router.delete("/:id", protect, creatorOnly, deleteQuiz);

export default router;
