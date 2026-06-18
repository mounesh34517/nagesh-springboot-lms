import { Link, useLocation } from "react-router-dom";

function Header() {

  const location = useLocation();

  let moduleName = "Dashboard";

  if (location.pathname.includes("/spring-core")) {
    moduleName = "Spring Core";
  } else if (location.pathname.includes("/module/mvc")) {
    moduleName = "Spring MVC";
  } else if (location.pathname.includes("/module/rest")) {
    moduleName = "REST APIs";
  } else if (location.pathname.includes("/module/security")) {
    moduleName = "Spring Security";
  }

  return (
    <nav className="navbar navbar-dark bg-dark">

      <div className="container-fluid">

        <Link
          to="/"
          className="navbar-brand"
        >
          Spring Mastery
        </Link>

        <span className="text-white fw-bold">
          {moduleName}
        </span>

      </div>

    </nav>
  );
}

export default Header;