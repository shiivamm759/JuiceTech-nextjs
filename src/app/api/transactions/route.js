import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { getUserTransactions } from "@/lib/services";

export async function GET() {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const transactions = await getUserTransactions(user.id);
    return NextResponse.json({ transactions }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load transactions.", details: error.message },
      { status: 500 }
    );
  }
}
