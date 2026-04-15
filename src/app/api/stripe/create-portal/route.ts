import { NextRequest, NextResponse } from "next/server";
import { SITE } from "@/config/seo";
import { getSessionFromRequest } from "@/lib/session";

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const { createCustomerPortalSession } = await import("@/lib/stripe");

    const user = await prisma.user.findUnique({
      where:  { id: session.userId },
      select: { stripeCustomerId: true },
    });

    const customerId = user?.stripeCustomerId ?? "";

    if (!customerId) {
      return NextResponse.json({ error: "No Stripe customer found for this account." }, { status: 400 });
    }

    const portalSession = await createCustomerPortalSession(
      customerId,
      `${SITE.url}/dashboard/billing`
    );

    return NextResponse.json({ url: portalSession.url });
  } catch (err) {
    console.error("[create-portal]", err);
    return NextResponse.json(
      { error: "Failed to create portal session." },
      { status: 500 }
    );
  }
}
