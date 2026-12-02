import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { getUserDeliveries } from "@/lib/services";

export async function GET() {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const deliveries = await getUserDeliveries(user.id);
    return NextResponse.json({ deliveries }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load deliveries.", details: error.message },
      { status: 500 }
    );
  }
}
