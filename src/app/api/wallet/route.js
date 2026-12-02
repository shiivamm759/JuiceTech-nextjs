import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { getUserWallet } from "@/lib/services";

export async function GET() {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const wallet = await getUserWallet(user.id);
    return NextResponse.json({ wallet }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load wallet.", details: error.message },
      { status: 500 }
    );
  }
}
