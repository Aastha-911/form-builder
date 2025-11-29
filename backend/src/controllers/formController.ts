import { Request, Response } from "express";
import Form from "../models/Form";

export const createForm = async (req: Request, res: Response) => {
  try {
    const form = await Form.create(req.body);
    res.json(form);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getForms = async (_req: Request, res: Response) => {
  const forms = await Form.find();
  res.json(forms);
};

export const getFormById = async (req: Request, res: Response) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
};

export const updateForm = async (req: Request, res: Response) => {
  const form = await Form.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(form);
};

export const deleteForm = async (req: Request, res: Response) => {
  await Form.findByIdAndDelete(req.params.id);
  res.json({ message: "Form deleted" });
};
