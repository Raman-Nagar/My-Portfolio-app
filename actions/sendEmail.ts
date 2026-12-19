"use server";

import nodemailer from "nodemailer";
import { validateString, getErrorMessage } from "@/lib/utils";

const transporter = nodemailer.createTransport({
  service: process.env.MAIL_SERVICE || "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export const sendEmail = async (formData: FormData) => {
  const senderName = formData.get("senderName");
  const senderEmail = formData.get("senderEmail");
  const projectType = formData.get("projectType");
  const budgetRange = formData.get("budgetRange");
  const message = formData.get("message");

  if (senderName !== null && senderName !== "" && !validateString(senderName, 120)) {
    return { error: "Please provide a valid name." };
  }
  if (!validateString(senderEmail, 500) || !senderEmail.includes("@")) {
    return { error: "Please provide a valid email address." };
  }
  if (!validateString(message, 5000)) {
    return { error: "Please enter a message before submitting." };
  }

  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.error(
      "Missing MAIL_USER or MAIL_PASS environment variables in hosting configuration."
    );
    return {
      error:
        "Contact form is currently updating. Please email me directly at ramannagar08082000@gmail.com or call +91 8770283974.",
    };
  }

  const safeName =
    typeof senderName === "string" && senderName.trim()
      ? escapeHtml(senderName.trim())
      : "Not provided";
  const safeEmail = escapeHtml(senderEmail.trim());
  const safeProjectType =
    typeof projectType === "string" && projectType.trim()
      ? escapeHtml(projectType.trim())
      : "General Inquiry";
  const safeBudget =
    typeof budgetRange === "string" && budgetRange.trim()
      ? escapeHtml(budgetRange.trim())
      : "Prefer to discuss";
  const safeMessage = escapeHtml(message.trim());

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.MAIL_USER,
      to: process.env.MAIL_TO || "ramannagar08082000@gmail.com",
      replyTo: senderEmail.trim(),
      subject: `[Portfolio Inquiry] ${safeProjectType} — ${safeName}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 20px auto; padding: 28px; border: 1px solid #e2ddd3; border-radius: 12px; background: #faf9f6; color: #141413;">
          <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #b4532a; margin: 0 0 8px 0; font-weight: 600;">New Portfolio Inquiry</p>
          <h2 style="margin: 0 0 20px 0; font-size: 22px; font-weight: 600;">${safeProjectType}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3; color: #57534e; width: 130px;"><strong>Name</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3; color: #57534e;"><strong>Email</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3;"><a href="mailto:${safeEmail}" style="color: #b4532a;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3; color: #57534e;"><strong>Project Type</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3;">${safeProjectType}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3; color: #57534e;"><strong>Budget Range</strong></td>
              <td style="padding: 8px 0; border-bottom: 1px solid #e2ddd3;">${safeBudget}</td>
            </tr>
          </table>
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #57534e; margin: 0 0 8px 0;"><strong>Message</strong></p>
          <p style="color: #141413; font-size: 15px; line-height: 1.65; white-space: pre-wrap; background: #ffffff; border: 1px solid #e2ddd3; border-radius: 8px; padding: 16px; margin: 0;">${safeMessage}</p>
        </div>
      `,
    });
    return { data: "Email sent successfully" };
  } catch (error: unknown) {
    console.error("Nodemailer delivery error:", getErrorMessage(error));
    return {
      error:
        "Unable to send message via form right now. Please reach out directly to ramannagar08082000@gmail.com or call +91 8770283974.",
    };
  }
};
