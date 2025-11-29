import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubmission extends Document {
  formId: Types.ObjectId; // <-- FIXED
  answers: Record<string, any>;
  submittedAt: Date;
}

const SubmissionSchema = new Schema<ISubmission>(
  {
    formId: {
      type: Schema.Types.ObjectId,
      ref: "Form",
      required: true,
    },
    answers: { type: Schema.Types.Mixed, required: true },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<ISubmission>("Submission", SubmissionSchema);
