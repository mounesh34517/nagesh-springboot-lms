import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaProjectDiagram,
  FaServer,
  FaShieldAlt,
  FaReact,
  FaShoppingCart,
  FaCode,
} from "react-icons/fa";

function Dashboard() {
  const modules = [
    {
      title: "Spring Core",
      topics: 14,
      icon: <FaLeaf />,
      route: "/module/core",
      color: "success",
      description: "Learn IOC, Dependency Injection, Beans and Core Concepts.",
    },
    {
      title: "Spring MVC",
      topics: 8,
      icon: <FaProjectDiagram />,
      route: "/module/mvc",
      color: "primary",
      description: "Build web applications using MVC architecture.",
    },
    {
      title: "REST APIs",
      topics: 10,
      icon: <FaServer />,
      route: "/module/rest",
      color: "warning",
      description: "Create scalable RESTful web services.",
    },
    {
      title: "Thymeleaf",
      topics: 6,
      icon: <FaCode />,
      route: "/module/thymeleaf",
      color: "info",
      description: "Server-side rendering using Thymeleaf templates.",
    },
    {
      title: "Spring Security",
      topics: 8,
      icon: <FaShieldAlt />,
      route: "/module/security",
      color: "danger",
      description: "Authentication, Authorization and JWT.",
    },
    {
      title: "React + Spring Boot",
      topics: 10,
      icon: <FaReact />,
      route: "/module/react",
      color: "secondary",
      description: "Connect React Frontend with Spring Backend.",
    },
    {
      title: "E-Commerce Project",
      topics: 15,
      icon: <FaShoppingCart />,
      route: "/module/ecommerce",
      color: "dark",
      description: "Build a complete full-stack project.",
    },
  ];

  return (
    <div className="container-fluid p-0">
      {/* HERO */}

      <section className="hero-section">
        <div className="container-fluid px-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1>Become a Spring Boot Full Stack Developer</h1>

              <p className="lead">
                Learn Spring Boot, React, Security, REST APIs and build
                real-world projects.
              </p>

              <Link to="/module/core" className="btn btn-light btn-lg me-3">
                Start Learning
              </Link>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="/images/java-fullstack.png"
                alt="Course"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}

      <section className="py-5 bg-light">
        <div className="container-fluid px-5">
          <div className="row text-center">
            <div className="col-md-3">
              <h2>71+</h2>
              <p>Total Topics</p>
            </div>

            <div className="col-md-3">
              <h2>7</h2>
              <p>Modules</p>
            </div>

            <div className="col-md-3">
              <h2>100+</h2>
              <p>Programs</p>
            </div>

            <div className="col-md-3">
              <h2>10+</h2>
              <p>Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}

      <section className="py-5">
        <div className="container-fluid px-5">
          <h2 className="fw-bold mb-4">Spring Boot Full Stack Learning Path</h2>

          <div className="row g-4">
            {modules.map((course, index) => (
              <div key={index} className="col-xl-3 col-lg-4 col-md-6">
                <div className="course-card">
                  <div className="course-banner">
                    <div className="course-icon">{course.icon}</div>
                  </div>

                  <div className="course-body">
                    <h5>{course.title}</h5>

                    <p>{course.description}</p>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="badge bg-primary">
                        {course.topics} Topics
                      </span>

                      <span className="text-success">Beginner</span>
                    </div>

                    <Link
                      to={course.route}
                      className="btn btn-primary w-100 mt-3"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING PATH */}

      <section className="bg-dark text-white py-5">
        <div className="container-fluid px-5">
          <h2 className="text-center mb-4">Learning Path</h2>

          <div className="row text-center">
            <div className="col">Spring Core</div>

            <div className="col">→</div>

            <div className="col">MVC</div>

            <div className="col">→</div>

            <div className="col">REST APIs</div>

            <div className="col">→</div>

            <div className="col">Security</div>

            <div className="col">→</div>

            <div className="col">React</div>

            <div className="col">→</div>

            <div className="col">Project</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
