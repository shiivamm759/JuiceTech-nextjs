export function TicketStatusBadge({ status }) {
  let cls = "badge badge-accent";
  if (status === "Resolved" || status === "Closed") {
    cls = "badge badge-active";
  } else if (status === "In Progress" || status === "Awaiting Customer") {
    cls = "badge badge-paused";
  } else if (status === "Open") {
    cls = "badge badge-expired";
  }
  return <span className={cls}>{status}</span>;
}

export function TicketPriorityBadge({ priority }) {
  let cls = "badge";
  let style = {
    backgroundColor: "var(--color-secondary)",
    color: "var(--color-text)",
    border: "1px solid var(--color-border)",
  };

  if (priority === "Urgent" || priority === "High") {
    cls = "badge badge-expired";
    style = undefined;
  } else if (priority === "Medium") {
    cls = "badge badge-accent";
    style = undefined;
  }

  return (
    <span className={cls} style={style}>
      {priority}
    </span>
  );
}
