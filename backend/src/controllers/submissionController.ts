import { Request, Response } from "express";
import Form from "../models/Form";
import Submission from "../models/Submission";

export const submitForm = async (req: Request, res: Response) => {
  try {
    const { formId, answers } = req.body;

    const form = await Form.findById(formId);
    if (!form) return res.status(404).json({ message: "Form not found" });

    const errors: Record<string, string> = {};

    form.fields.forEach((field) => {
      const value = answers[field.name];

      if (field.required && !value) {
        errors[field.name] = `${field.label} is required`;
      }

      if (field.validation?.regex) {
        const regex = new RegExp(field.validation.regex);
        if (!regex.test(value)) {
          errors[field.name] = `${field.label} is invalid`;
        }
      }
    });

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    const submission = await Submission.create({ formId, answers });
    res.json(submission);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getSubmissions = async (req: Request, res: Response) => {
  const submissions = await Submission.find({ formId: req.params.formId });
  res.json(submissions);
};
