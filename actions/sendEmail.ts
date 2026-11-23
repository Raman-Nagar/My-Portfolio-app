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
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  if (!validateString(senderEmail, 500)) {
    return { error: "Please provide a valid email address." };
  }
  if (!validateString(message, 5000)) {
    return { error: "Please enter a message before submitting." };
  }

  // Pre-flight check for configured credentials
  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.error(
      "Missing MAIL_USER or MAIL_PASS environment variables in hosting configuration."
    );
    return {
      error:
        "Contact form is currently updating. Please email me directly at ramannagar08082000@gmail.com or call +91 8770283974.",
    };
  }

  const safeMessage = escapeHtml(message);
  const safeEmail = escapeHtml(senderEmail);

  try {
    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.MAIL_USER,
      to: process.env.MAIL_TO || "ramannagar08082000@gmail.com",
      replyTo: senderEmail,
      subject: `New portfolio inquiry from ${safeEmail}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 20px auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #ffffff;">
          <h3 style="color: #4f46e5; margin-top: 0; font-size: 20px;">New Message from Portfolio Website</h3>
          <p style="color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #6b7280; font-size: 13px; margin: 0;"><strong>Sender Email:</strong> <a href="mailto:${safeEmail}" style="color: #4f46e5;">${safeEmail}</a></p>
        </div>
      `,
    });
    return { data: "Email sent successfully" };
  } catch (error: unknown) {
    // Log real internal error on server console for developer troubleshooting
    console.error("Nodemailer delivery error:", getErrorMessage(error));

    // Return friendly, professional error with fallback for visitors
    return {
      error:
        "Unable to send message via form right now. Please reach out directly to ramannagar08082000@gmail.com or call +91 8770283974.",
    };
  }
};
