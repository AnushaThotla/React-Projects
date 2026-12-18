
function DashboardSummary({ bugs }) {

  const total = bugs.length;

  const completed = bugs.filter(
    bug => bug.status === "Completed"
  ).length;

  const pending = bugs.filter(
    bug => bug.status === "Pending"
  ).length;

  const inProgress = bugs.filter(
    bug => bug.status === "In Progress"
  ).length;

  return (
    <div className="summary-grid">

      <div className="summary-card total">
        <span>Total Bugs</span>
        <h2>{total}</h2>
        <small>All reported issues</small>
      </div>

      <div className="summary-card completed">
        <span>Completed</span>
        <h2>{completed}</h2>
        <small>Successfully resolved</small>
      </div>

      <div className="summary-card progress">
        <span>In Progress</span>
        <h2>{inProgress}</h2>
        <small>Currently working</small>
      </div>

      <div className="summary-card pending">
        <span>Pending</span>
        <h2>{pending}</h2>
        <small>Waiting for action</small>
      </div>

    </div>
  );
}

export default DashboardSummary;
