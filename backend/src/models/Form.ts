import mongoose, { Schema, Document } from "mongoose";

export interface IFieldOption {
  label: string;
  value: string;
  children?: IField[];
}

export interface IField {
  label: string;
  type: string;
  name: string;
  required: boolean;
  order: number;
  options?: IFieldOption[];
  validation?: {
    min?: number;
    max?: number;
    regex?: string;
  };
  nestedFields?: IField[];
}

export interface IForm extends Document {
  title: string;
  description: string;
  fields: IField[];
}

/* ---------------- FIELD OPTION SCHEMA ---------------- */
const FieldOptionSchema = new Schema<IFieldOption>({
  label: { type: String, required: true },
  value: { type: String, required: true },
  children: { type: [], default: [] }, // allow nested fields later
});

/* ---------------- FIELD SCHEMA ---------------- */
const FieldSchema = new Schema<IField>({
  label: { type: String, required: true },

  type: {
    type: String,
    enum: [
      "text",
      "textarea",
      "number",
      "email",
      "date",
      "checkbox",
      "radio",
      "select",
      "group",
    ],
    required: true,
  },

  name: { type: String, required: true },
  required: { type: Boolean, default: false },
  order: { type: Number, required: true },

  options: { type: [FieldOptionSchema], default: [] },

  validation: {
    min: Number,
    max: Number,
    regex: String,
  },

  nestedFields: { type: [this], default: [] },
});

/* ---------------- FORM SCHEMA ---------------- */
const FormSchema = new Schema<IForm>(
  {
    title: { type: String, required: true },
    description: String,
    fields: [FieldSchema],
  },
  { timestamps: true }
);

export default mongoose.model<IForm>("Form", FormSchema);
