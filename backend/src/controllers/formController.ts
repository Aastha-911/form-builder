import { Request, Response } from "express";
import Form from "../models/Form";

export const createForm = async (req: Request, res: Response) => {
  try {
    const form = await Form.create(req.body);
    res.status(201).json(form);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getForms = async (_req: Request, res: Response) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.json(forms);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFormById = async (req: Request, res: Response) => {
  try {
    const form = await Form.findById(req.params.id);

    if (!form) return res.status(404).json({ message: "Form not found" });

    res.json(form);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateForm = async (req: Request, res: Response) => {
  try {
    const form = await Form.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!form) return res.status(404).json({ message: "Form not found" });

    res.json(form);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteForm = async (req: Request, res: Response) => {
  try {
    const deleted = await Form.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ message: "Form not found" });

    res.json({ message: "Form deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
