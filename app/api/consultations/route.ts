import { Resend } from "resend";
import { consultationSchema } from "@/lib/consultation";
export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > 12000)
    return Response.json({ error: "Request too large." }, { status: 413 });
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = consultationSchema.safeParse(raw);
  if (!parsed.success)
    return Response.json(
      { error: parsed.error.issues[0].message },
      { status: 400 }
    );
  const x = parsed.data;
  const {
    TURNSTILE_SECRET_KEY,
    RESEND_API_KEY,
    CONSULTATION_FROM,
    CONSULTATION_TO,
  } = process.env;
  if (
    !TURNSTILE_SECRET_KEY ||
    !RESEND_API_KEY ||
    !CONSULTATION_FROM ||
    !CONSULTATION_TO
  )
    return Response.json(
      {
        error:
          "Online consultation requests are not yet configured. Please check back later.",
      },
      { status: 503 }
    );
  try {
    const challenge = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: TURNSTILE_SECRET_KEY,
          response: x.token,
        }),
        signal: AbortSignal.timeout(10000),
      }
    );
    const verified = await challenge.json();
    const expected = new URL(process.env.NEXT_PUBLIC_SITE_URL || req.url)
      .hostname;
    if (
      !verified.success ||
      verified.hostname !== expected ||
      verified.action !== "consultation"
    )
      return Response.json(
        { error: "Spam verification failed. Please try verification again." },
        { status: 403 }
      );
    const resend = new Resend(RESEND_API_KEY);
    const result = await resend.emails.send({
      from: CONSULTATION_FROM,
      to: CONSULTATION_TO,
      replyTo: x.email,
      subject: "New consultation request",
      text:
        "Name: " +
        x.name +
        "\nEmail: " +
        x.email +
        "\nPhone: " +
        x.phone +
        "\nPreferred date: " +
        x.date +
        "\nPreferred time: " +
        x.time +
        " (Africa/Lagos)\nFormat: " +
        x.format +
        "\nPrivacy acknowledged: yes",
    });
    if (result.error)
      return Response.json(
        { error: "Your request could not be sent. Please try again later." },
        { status: 502 }
      );
    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "The request could not be confirmed. Please try again later." },
      { status: 502 }
    );
  }
}
