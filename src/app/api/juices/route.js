import { NextResponse } from "next/server";
import { getAllJuices } from "@/lib/services";

export async function GET() {
  try {
    const juices = await getAllJuices();
    return NextResponse.json({ juices }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch juices.", details: error.message },
      { status: 500 }
    );
  }
}
