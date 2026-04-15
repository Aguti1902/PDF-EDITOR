import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const { prisma } = await import("@/lib/prisma");
    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });

    // Always return 200 to avoid user enumeration (don't reveal if email exists)
    if (!user) {
      return NextResponse.json({ ok: true });
    }

    // TODO: generate a secure reset token, store it in DB, and send email via your email provider
    // For now, we acknowledge the request. Wire up an email service (Resend, SendGrid, etc.)
    // to actually deliver the reset link.
    console.log(`[forgot-password] Password reset requested for: ${email}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[forgot-password]", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
