import { NextResponse } from "next/server";
import { getApiUser, hasRole } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/services";

export async function GET() {
  const user = await getApiUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!hasRole(user, ["ADMIN"])) {
    return NextResponse.json(
      { error: "Forbidden: Admin role required." },
      { status: 403 }
    );
  }

  try {
    const data = await getAdminDashboardData();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch admin data.", details: error.message },
      { status: 500 }
    );
  }
}
