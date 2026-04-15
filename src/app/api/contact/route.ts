import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!email || !subject || !message) {
      return NextResponse.json(
        { error: "Email, subject and message are required." },
        { status: 400 }
      );
    }

    const session = await getSessionFromRequest(req);

    const { prisma } = await import("@/lib/prisma");

    await prisma.supportTicket.create({
      data: {
        userId:  session?.userId ?? null,
        email:   email.trim().toLowerCase(),
        subject: subject.trim(),
        message: `From: ${name ?? "Anonymous"}\n\n${message.trim()}`,
        status:  "open",
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
