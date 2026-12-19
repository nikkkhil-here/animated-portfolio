import type { EvalStatus } from "@/lib/data";

export function statusBadgeClass(status: EvalStatus) {
  if (status === "Live") return "badge-live";
  if (status === "Built") return "badge-built";
  return "badge-progress";
}

export default function StatusBadge({
  status,
  className = "",
}: {
  status: EvalStatus;
  className?: string;
}) {
  return (
    <span className={`badge ${statusBadgeClass(status)} ${className}`}>
      <span className="badge-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
