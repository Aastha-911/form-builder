import express from "express";
import {
  submitForm,
  getSubmissions,
} from "../controllers/submissionController";

const router = express.Router();

router.post("/", submitForm);
router.get("/:formId", getSubmissions);

export default router;
