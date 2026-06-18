function RightSidebar() {

  return (
    <div className="right-sidebar">

      <div className="card mb-3">

        <div className="card-body">

          <h6>Course Progress</h6>

          <div className="progress">

            <div
              className="progress-bar"
              style={{
                width:"30%"
              }}
            >
              30%
            </div>

          </div>

        </div>

      </div>

      <div className="card">

        <div className="card-body">

          <h6>Quick Links</h6>

          <ul>
            <li>Assignments</li>
            <li>Quiz</li>
            <li>Interview Questions</li>
          </ul>

        </div>

      </div>

    </div>
  );
}

export default RightSidebar;