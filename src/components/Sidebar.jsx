import { Link } from "react-router-dom";
import coreTopics from "../data/core";

function Sidebar() {

  return (
    <div className="sidebar-container">

      <h5 className="mb-3">
        Spring Core
      </h5>

      {
        coreTopics.map(topic=>(
          <Link
            key={topic.id}
            to={`/spring-core/${topic.id}`}
            className="sidebar-link"
          >
            {topic.id}. {topic.title}
          </Link>
        ))
      }

    </div>
  );
}

export default Sidebar;