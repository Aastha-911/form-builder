import { Router } from "express";
import { adminAuth } from "../middleware/adminAuth";
import { createForm } from "../controllers/formController";

const router = Router();

router.post("/forms", adminAuth, createForm);

export default router;
