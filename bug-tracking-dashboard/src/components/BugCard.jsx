
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";

function BugCard({ bug }) {
  const {
    id,
    title,
    project,
    description,
    developer,
    priority,
    status,
    date
  } = bug;

  return (
    <div className="bug-card">

      <div className="bug-card-top">
        <span className="bug-id">BUG-{id}</span>
        <PriorityBadge priority={priority} />
      </div>

      <h3>{title}</h3>

      <p className="bug-description">{description}</p>

      <div className="bug-details">
        <p><strong>Project:</strong> {project}</p>
        <p><strong>Developer:</strong> {developer}</p>
        <p><strong>Reported:</strong> {date}</p>
      </div>

      <div className="bug-card-bottom">
        <StatusBadge status={status} />
        <span className="bug-developer">
          {developer.charAt(0)}
        </span>
      </div>

    </div>
  );
}

export default BugCard;
