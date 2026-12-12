import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildAdminNotificationEmail,
  buildUserConfirmationEmail,
} from "@/lib/emailTemplates";
import type { ParticipationOption } from "@/lib/submitInterest";

const ALLOWED_INTERESTS = new Set<ParticipationOption>([
  "Volunteer",
  "Collaborate",
  "Partner",
  "Share Story",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const fullName = typeof body?.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const city = typeof body?.city === "string" ? body.city.trim() : "";
    const interest = typeof body?.interest === "string" ? body.interest.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    const fieldErrors: Record<string, string> = {};

    if (!fullName) {
      fieldErrors.fullName = "Please enter your full name.";
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (!city) {
      fieldErrors.city = "Please enter your city.";
    }
    if (!ALLOWED_INTERESTS.has(interest as ParticipationOption)) {
      fieldErrors.interest = "Please select how you would like to participate.";
    }
    if (!message || message.length < 10) {
      fieldErrors.message = "Please share a brief message (at least 10 characters).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email service is not configured on the server.",
        },
        { status: 500 }
      );
    }

    const receivedAt = new Date().toISOString();
    const payload = {
      fullName,
      email,
      city,
      interest: interest as ParticipationOption,
      message,
    };

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const userMail = buildUserConfirmationEmail(payload);
    const adminMail = buildAdminNotificationEmail(payload, receivedAt);

    await Promise.all([
      transporter.sendMail({
        from: `"OWN IT INDIA" <${smtpUser}>`,
        to: email,
        replyTo: smtpUser,
        subject: userMail.subject,
        html: userMail.html,
        text: userMail.text,
      }),
      transporter.sendMail({
        from: `"OWN IT INDIA Website" <${smtpUser}>`,
        to: smtpUser,
        replyTo: email,
        subject: adminMail.subject,
        html: adminMail.html,
        text: adminMail.text,
      }),
    ]);

    return NextResponse.json(
      {
        ok: true,
        receivedAt,
        pathway: payload.interest,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Failed to send Expression of Interest email:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your confirmation email right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
