import springCoreTopics from "../data/springCoreTopics";
import { Link } from "react-router-dom";

function SpringCore() {
  return (
    <div className="container mt-4">
      <h2>Spring Core Module</h2>

      <div className="row">
        {springCoreTopics.map((topic) => (
          <div className="col-md-4 mb-3" key={topic.id}>
            <div className="card shadow">
              <div className="card-body">
                <h5>{topic.title}</h5>

                <Link
                  to={`/spring-core/${topic.id}`}
                  className="btn btn-primary"
                >
                  Learn Topic
                </Link>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SpringCore;