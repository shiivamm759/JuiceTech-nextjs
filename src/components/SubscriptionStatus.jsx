export default function SubscriptionStatus({ status }) {
  const normalized = status || "No Plan";
  let className = "badge badge-accent";

  if (normalized === "Active") {
    className = "badge badge-active";
  } else if (normalized === "Paused") {
    className = "badge badge-paused";
  } else if (normalized === "Expired") {
    className = "badge badge-expired";
  }

  return <span className={className}>{normalized}</span>;
}
