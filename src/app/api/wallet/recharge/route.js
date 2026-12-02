import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { rechargeUserWallet } from "@/lib/services";
import { validateRechargeAmount } from "@/lib/validators";

export async function POST(request) {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const body = await request.json();
    const validation = validateRechargeAmount(body.amount);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const result = await rechargeUserWallet(
      user.id,
      validation.amount,
      body.method || "Simulated UPI Demo"
    );

    return NextResponse.json(
      {
        message: `Simulated recharge of ₹${validation.amount} completed.`,
        wallet: result.wallet,
        transaction: result.transaction,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
