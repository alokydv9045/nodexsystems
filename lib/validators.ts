import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(25)
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().trim().min(1, "Please select a service.").max(120),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  timeline: z.string().trim().max(80).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (min 10 chars).")
    .max(2500, "Message is too long."),
  source: z.string().trim().max(120).default("website"),
  consent: z
    .boolean()
    .refine((v) => v === true, "Please accept the Privacy Policy to continue."),
  website: z.string().max(0).optional(), // Honeypot field
});

export type LeadInput = z.infer<typeof leadSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const applicationSchema = z.object({
  jobTitle: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2, "Full name is required.").max(100),
  email: z.string().trim().email("Valid email is required.").max(160),
  phone: z.string().trim().min(7, "Phone number is required.").max(25),
  portfolioUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL (https://...).")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Tell us briefly about your relevant experience.")
    .max(2000),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
