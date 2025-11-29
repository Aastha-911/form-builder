import mongoose, { Schema, Document } from "mongoose";

export interface IField {
  label: string;
  type: string;
  name: string;
  required: boolean;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    regex?: string;
  };
  order: number;
  nestedFields?: IField[];
}
export interface IForm extends Document {
  title: string;
  description: string;
  fields: IField[];
}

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
    ],
    required: true,
  },
  name: { type: String, required: true },
  required: { type: Boolean, default: false },
  options: [String],
  validation: {
    min: Number,
    max: Number,
    regex: String,
  },
  order: Number,
  nestedFields: [],
});

const FormSchema = new Schema<IForm>(
  {
    title: String,
    description: String,
    fields: [FieldSchema],
  },
  { timestamps: true }
);

export default mongoose.model<IForm>("Form", FormSchema);
