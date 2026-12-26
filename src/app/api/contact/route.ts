import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  contact?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const contact = (body.contact ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !contact || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, contact info, and message." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL ?? "hanishsingh030@gmail.com";

    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [recipient],
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nContact: ${contact}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          { ok: true, mode: "compose", recipient },
          { status: 200 }
        );
      }

      return NextResponse.json({ ok: true, mode: "delivered", recipient });
    }

    return NextResponse.json({ ok: true, mode: "compose", recipient });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request right now." },
      { status: 400 }
    );
  }
}
