import { NextResponse } from "next/server";
import { getJuiceById } from "@/lib/services";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    const juice = await getJuiceById(id);

    if (!juice) {
      return NextResponse.json({ error: "Juice not found." }, { status: 404 });
    }

    return NextResponse.json({ juice }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch juice details.", details: error.message },
      { status: 500 }
    );
  }
}
