import express from "express";
import {
  createForm,
  getForms,
  getFormById,
  updateForm,
  deleteForm,
} from "../controllers/formController";
import { adminAuth } from "../middleware/adminAuth";

const router = express.Router();

router.post("/", adminAuth, createForm);
router.get("/", getForms);
router.get("/:id", getFormById);
router.put("/:id", adminAuth, updateForm);
router.delete("/:id", adminAuth, deleteForm);

export default router;
