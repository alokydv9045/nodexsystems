import mongoose, { Schema, model, models } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, index: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    service: { type: String, required: true, trim: true },
    budget: { type: String, trim: true },
    timeline: { type: String, trim: true },
    message: { type: String, required: true },
    source: { type: String, default: "website", index: true },
    status: {
      type: String,
      enum: ["new", "contacted", "won", "lost"],
      default: "new",
      index: true,
    },
    notes: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

const NewsletterSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const ApplicationSchema = new Schema(
  {
    jobTitle: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    portfolioUrl: { type: String, trim: true },
    resumeFileName: { type: String, trim: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "reviewing", "shortlisted", "rejected"],
      default: "new",
      index: true,
    },
    notes: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

export const LeadModel = models.Lead || model("Lead", LeadSchema);
export const NewsletterModel =
  models.Newsletter || model("Newsletter", NewsletterSchema);
export const ApplicationModel =
  models.Application || model("Application", ApplicationSchema);

export type { mongoose };
