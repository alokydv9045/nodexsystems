import nodemailer from "nodemailer";

interface LeadMailPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  source: string;
}

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user, pass },
  });
}

export async function sendLeadNotifications(lead: LeadMailPayload): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) return;

  const from = process.env.SMTP_FROM || process.env.SMTP_USER || "systemsnodex@gmail.com";
  const salesTo = process.env.SALES_NOTIFY_EMAIL || "systemsnodex@gmail.com";

  try {
    await Promise.all([
      transporter.sendMail({
        from,
        to: salesTo,
        subject: `[NodeX Lead] ${lead.service} — ${lead.name}`,
        text: [
          `New inquiry from ${lead.source}`,
          `Name: ${lead.name}`,
          `Email: ${lead.email}`,
          `Phone: ${lead.phone || "N/A"}`,
          `Company: ${lead.company || "N/A"}`,
          `Service: ${lead.service}`,
          `Budget: ${lead.budget || "N/A"}`,
          `Timeline: ${lead.timeline || "N/A"}`,
          `Message:\n${lead.message}`,
        ].join("\n"),
      }),
      transporter.sendMail({
        from,
        to: lead.email,
        subject: "We received your inquiry — NodeX Systems Pvt. Ltd.",
        text: [
          `Hi ${lead.name},`,
          "",
          "Thank you for contacting NodeX Systems Pvt. Ltd.",
          `Our engineering team has received your inquiry regarding "${lead.service}" and will reply within 24–48 hours with scope, timeline, and next steps.`,
          "",
          "Official communication comes only from systemsnodex@gmail.com.",
          "",
          "Best regards,",
          "NodeX Systems Engineering Desk",
          "https://www.nodexsystems.live",
        ].join("\n"),
      }),
    ]);
  } catch (err) {
    console.error("Lead email notification failed:", err);
  }
}
