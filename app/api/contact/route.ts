import { NextResponse } from "next/server";

const recipient = "sam.humangrp@gmail.com";

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email service is not configured" },
      { status: 503 },
    );
  }

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const storeUrl =
    typeof body?.storeUrl === "string" ? body.storeUrl.trim() : "";
  const projectType =
    typeof body?.projectType === "string" ? body.projectType.trim() : "";
  const volume = typeof body?.volume === "string" ? body.volume.trim() : "";
  const offerType =
    typeof body?.offerType === "string" ? body.offerType.trim() : "";
  const currentStack =
    typeof body?.currentStack === "string" ? body.currentStack.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please provide a name, valid email, and message" },
      { status: 400 },
    );
  }

  const emailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to: [recipient],
      reply_to: email,
      subject: `New inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Store or funnel URL: ${storeUrl || "Not provided"}`,
        `Project type: ${projectType || "Not provided"}`,
        `Monthly traffic or orders: ${volume || "Not provided"}`,
        `Offer type: ${offerType || "Not provided"}`,
        `Current stack: ${currentStack || "Not provided"}`,
        "",
        message,
      ].join("\n"),
    }),
  });

  if (!emailResponse.ok) {
    return NextResponse.json(
      { error: "Unable to deliver message" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
