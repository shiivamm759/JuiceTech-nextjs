import PlannerClient from "@/components/PlannerClient";
import { requireCustomer } from "@/lib/auth";
import { getAllJuices, getUserJuicePlans } from "@/lib/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Juice Planner",
};

export default async function PlannerPage({ searchParams }) {
  const user = await requireCustomer();
  const resolvedParams = await searchParams;
  const preselectedJuiceId = resolvedParams?.juiceId || null;

  const [juices, plans] = await Promise.all([
    getAllJuices(),
    getUserJuicePlans(user.id),
  ]);

  return (
    <PlannerClient
      juices={juices}
      initialPlans={plans}
      preselectedJuiceId={preselectedJuiceId}
    />
  );
}
