import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { createUserSubscription, getUserSubscriptions } from "@/lib/services";

export async function GET() {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const subscriptions = await getUserSubscriptions(user.id);
    return NextResponse.json({ subscriptions }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load subscriptions.", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const body = await request.json();
    const { planName, frequency } = body;
    if (!planName) {
      return NextResponse.json({ error: "Plan name is required." }, { status: 400 });
    }

    const subscription = await createUserSubscription(user.id, { planName, frequency });
    return NextResponse.json(
      { message: "Subscription activated successfully.", subscription },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
