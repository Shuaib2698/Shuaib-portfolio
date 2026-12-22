// src/app/api/send/route.js
import { NextResponse } from "next/server";
import { Resend } from "resend";

const TO_EMAIL = "298shuaib@gmail.com";

export const dynamic = "force-dynamic";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          success: false,
          error: "Email service is not configured. Missing RESEND_API_KEY.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { email, subject, message } = await req.json();

    if (!email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    const safeEmail = escapeHtml(email.trim());
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br>");

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>New Portfolio Message</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937; margin: 0; padding: 24px; background-color: #f3f4f6;">
          <div style="max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background: #ffffff;">
            <h2 style="color: #d97706; border-bottom: 2px solid #f59e0b; padding-bottom: 10px; margin-top: 0;">
              New Portfolio Contact Message
            </h2>
            <p><strong>From:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Received:</strong> ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
            <div style="margin-top: 20px;">
              <strong>Message:</strong>
              <div style="background-color: #f9fafb; padding: 16px; border-left: 4px solid #f59e0b; margin-top: 8px; border-radius: 6px;">
                ${safeMessage}
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const result = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [TO_EMAIL],
      replyTo: email.trim(),
      subject: `Portfolio Contact: ${subject.trim()}`,
      html: htmlContent,
    });

    if (result?.error) {
      console.error("Resend API error:", result.error);
      return NextResponse.json(
        {
          success: false,
          error: result.error.message || "Failed to send email via Resend.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: result?.data?.id || result?.id || null,
      message: "Email sent successfully!",
    });
  } catch (error) {
    console.error("Email send failed:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Internal server error. Please try again later.",
      },
      { status: 500 }
    );
  }
}
