import { Link } from "react-router-dom";
import coreTopics from "../data/core";

function ModulePage() {

  return (
    <div className="container py-4">

      <h1>
        Spring Core
      </h1>

      <hr />

      {coreTopics.map((topic) => (

        <div
          key={topic.id}
          className="
          card
          mb-3
          shadow-sm
          "
        >

          <div className="card-body">

            <div
              className="
              d-flex
              justify-content-between
              "
            >

              <div>

                <h5>
                  {topic.id}. {topic.title}
                </h5>

                <small>
                  {topic.level}
                </small>

              </div>

              <Link
                className="btn btn-primary"
                to={`/spring-core/${topic.id}`}
              >
                Open Topic
              </Link>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default ModulePage;