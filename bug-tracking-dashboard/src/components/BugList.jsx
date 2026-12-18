
import BugCard from "./BugCard";

function BugList({ bugs }) {

  return (
    <div className="bug-list">

      {bugs.length > 0 ? (

        bugs.map((bug) => (
          <BugCard
            key={bug.id}
            bug={bug}
          />
        ))

      ) : (

        <div className="no-results">
          <h3>No bugs found!</h3>
          <p>Try changing your search or filters.</p>
        </div>

      )}

    </div>
  );
}

export default BugList;
