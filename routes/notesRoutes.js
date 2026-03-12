import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createNote,
  getNotes,
  deleteNote,
  updateNote,
} from "../controllers/notesController.js";
import { body } from "express-validator";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  [
    body("title")
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ max: 100 })
      .withMessage("Title too long"),

    body("content").notEmpty().withMessage("Content is required"),
  ],
  createNote,
);
router.get("/", authMiddleware, getNotes);
router.delete("/:id", authMiddleware, deleteNote);
router.put("/:id", authMiddleware, updateNote);

export default router;
