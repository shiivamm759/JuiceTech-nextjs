import { NextResponse } from "next/server";
import { requireApiCustomer } from "@/lib/auth";
import { pauseUserSubscription, resumeUserSubscription } from "@/lib/services";
import { validatePauseDates } from "@/lib/validators";

export async function PUT(request, { params }) {
  const auth = await requireApiCustomer();
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const user = auth.user;

  try {
    const { id } = await params;
    const body = await request.json();
    const { action, pauseStartDate, resumeDate } = body;

    if (action === "pause") {
      const validation = validatePauseDates({ pauseStartDate, resumeDate });
      if (!validation.valid) {
        return NextResponse.json(
          { error: Object.values(validation.errors)[0], errors: validation.errors },
          { status: 400 }
        );
      }
      const subscription = await pauseUserSubscription(user.id, id, {
        pauseStartDate,
        resumeDate,
      });
      return NextResponse.json(
        { message: "Subscription paused.", subscription },
        { status: 200 }
      );
    }

    if (action === "resume") {
      const subscription = await resumeUserSubscription(user.id, id);
      return NextResponse.json(
        { message: "Subscription resumed.", subscription },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { error: "Invalid action. Use 'pause' or 'resume'." },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
