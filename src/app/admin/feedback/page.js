import AdminFeedbackClient from "@/components/AdminFeedbackClient";
import { requireAdmin } from "@/lib/auth";
import { getAdminFeedbacksAndAnalytics } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Feedback",
};

export default async function AdminFeedbackPage() {
  await requireAdmin();
  const { feedbacks, analytics } = await getAdminFeedbacksAndAnalytics();
  return <AdminFeedbackClient feedbacks={feedbacks} analytics={analytics} />;
}
