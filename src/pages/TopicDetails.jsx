import { useParams, Link } from "react-router-dom";
import coreTopics from "../data/core";
import "../assets/css/tutorial.css";
import MainLayout from "../layouts/MainLayout";

function TopicDetails() {
  const { id } = useParams();

  const topicId = Number(id);

  const topic = coreTopics.find(
    (item) => item.id === topicId
  );

  if (!topic) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Topic Not Found
        </div>
      </div>
    );
  }

  const currentIndex = coreTopics.findIndex(
    (item) => item.id === topicId
  );

  const previousTopic =
    currentIndex > 0
      ? coreTopics[currentIndex - 1]
      : null;

  const nextTopic =
    currentIndex < coreTopics.length - 1
      ? coreTopics[currentIndex + 1]
      : null;

  const progress =
    ((currentIndex + 1) / coreTopics.length) *
    100;

  return (
  <MainLayout>

    <div className="topic-page">

      <div className="row">

        {/* Sidebar */}

        {/* <div className="col-lg-3 mb-4">

          <div className="sidebar">

            <h4 className="mb-3">
              Spring Core
            </h4>

            <hr />

            {coreTopics.map((item) => (
              <Link
                key={item.id}
                to={`/spring-core/${item.id}`}
                className={`topic-link ${
                  item.id === topicId
                    ? "active"
                    : ""
                }`}
              >
                {item.id}. {item.title}
              </Link>
            ))}

          </div>

        </div> */}

        {/* Main Content */}

        <div className="col-lg-9">

          <div className="mb-3">

  <nav>

    <ol className="breadcrumb">

      <li className="breadcrumb-item">

        <Link to="/">
          Home
        </Link>

      </li>

      <li className="breadcrumb-item">

        <Link to="/module/core">
          Spring Core
        </Link>

      </li>

      <li className="breadcrumb-item active">

        {topic.title}

      </li>

    </ol>

  </nav>

</div>

          {/* Hero Header */}

          <div className="course-header mb-4">

            <h1>{topic.title}</h1>

            <p className="mt-3 mb-3">
              Learn Spring Framework
              step-by-step with examples,
              interview questions and
              real-time use cases.
            </p>

            <div>

              <span className="badge bg-success me-2">
                {topic.level}
              </span>

              <span className="badge bg-primary">
                {topic.duration}
              </span>

            </div>

          </div>

          {/* Progress */}

          <div className="card content-card">

            <div className="card-body">

              <div className="d-flex justify-content-between">

                <h6>Course Progress</h6>

                <strong>
                  {Math.round(progress)}%
                </strong>

              </div>

              <div className="progress mt-2">

                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{
                    width: `${progress}%`
                  }}
                >
                </div>

              </div>

            </div>

          </div>

          {/* Definition */}

          {topic.definition && (

            <div className="card content-card">

              <div className="card-header bg-primary text-white">
                Definition
              </div>

              <div className="card-body">

                <p
                  style={{
                    whiteSpace: "pre-line"
                  }}
                >
                  {topic.definition}
                </p>

              </div>

            </div>

          )}

          {/* Objectives */}

          {topic.objectives && (

            <div className="card content-card">

              <div className="card-header bg-success text-white">
                Learning Objectives
              </div>

              <div className="card-body">

                <ul>

                  {topic.objectives.map(
                    (obj, index) => (

                      <li key={index}>
                        {obj}
                      </li>

                    )
                  )}

                </ul>

              </div>

            </div>

          )}

          {/* Theory */}

          {topic.theory && (

            <div className="card content-card">

              <div className="card-header bg-info text-white">
                Detailed Explanation
              </div>

              <div className="card-body">

                <pre
                  style={{
                    whiteSpace:
                      "pre-wrap",
                    fontFamily:
                      "inherit",
                  }}
                >
                  {topic.theory}
                </pre>

              </div>

            </div>

          )}

          {/* Advantages */}

          {topic.advantages && (

            <div className="card content-card">

              <div className="card-header bg-warning">
                Advantages
              </div>

              <div className="card-body">

                <ul>

                  {topic.advantages.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            </div>

          )}

          {/* Architecture */}

          {topic.architecture && (

            <div className="card content-card">

              <div className="card-header bg-dark text-white">
                Architecture
              </div>

              <div className="card-body">

                <div className="code-block">

                  <pre>
                    {topic.architecture}
                  </pre>

                </div>

              </div>

            </div>

          )}

          {/* Syntax */}

          {topic.syntax && (

            <div className="card content-card">

              <div className="card-header bg-secondary text-white">
                Syntax
              </div>

              <div className="card-body">

                <div className="code-block">

                  <pre>
                    {topic.syntax}
                  </pre>

                </div>

              </div>

            </div>

          )}

          {/* Example */}

          {topic.example && (

            <div className="card content-card">

              <div className="card-header bg-primary text-white">
                Example Program
              </div>

              <div className="card-body">

                <div className="code-block">

                  <pre>
                    {topic.example}
                  </pre>

                </div>

              </div>

            </div>

          )}

          {/* Mini Project Specific Code */}

          {[
            {
              title: "Model Class",
              data: topic.modelClass
            },
            {
              title: "Repository Layer",
              data: topic.repositoryCode
            },
            {
              title: "Service Layer",
              data: topic.serviceCode
            },
            {
              title: "Controller Layer",
              data: topic.controllerCode
            },
            {
              title: "Configuration Class",
              data: topic.configCode
            },
            {
              title: "Main Class",
              data: topic.mainClass
            }
          ].map(
            (section, index) =>
              section.data && (

                <div
                  key={index}
                  className="card content-card"
                >

                  <div className="card-header bg-success text-white">
                    {section.title}
                  </div>

                  <div className="card-body">

                    <div className="code-block">

                      <pre>
                        {section.data}
                      </pre>

                    </div>

                  </div>

                </div>

              )
          )}

          {/* Output */}

          {topic.output && (

            <div className="card content-card">

              <div className="card-header bg-success text-white">
                Output
              </div>

              <div className="card-body">

                <div className="alert alert-success">

                  <pre>
                    {topic.output}
                  </pre>

                </div>

              </div>

            </div>

          )}

          {/* Real Time Use Case */}

          {topic.realtimeUseCase && (

            <div className="card content-card">

              <div className="card-header bg-warning">
                Real Time Use Case
              </div>

              <div className="card-body">

                <p
                  style={{
                    whiteSpace:
                      "pre-line"
                  }}
                >
                  {topic.realtimeUseCase}
                </p>

              </div>

            </div>

          )}

          {/* Interview Questions */}

          {topic.interviewQuestions && (

            <div className="card content-card">

              <div className="card-header bg-danger text-white">
                Interview Questions
              </div>

              <div className="card-body">

                {topic.interviewQuestions.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="
                      interview-card
                      card
                      mb-3
                      "
                    >

                      <div className="card-body">

                        <h6>
                          Q{index + 1}.{" "}
                          {item.question}
                        </h6>

                        <p>
                          <strong>
                            Answer:
                          </strong>{" "}
                          {item.answer}
                        </p>

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          )}

          {/* Assignments */}

          {topic.assignments && (

            <div className="card content-card">

              <div className="card-header bg-dark text-white">
                Assignments
              </div>

              <div className="card-body">

                <ul>

                  {topic.assignments.map(
                    (item, index) => (

                      <li key={index}>
                        {item}
                      </li>

                    )
                  )}

                </ul>

              </div>

            </div>

          )}

          {/* Quiz */}

          {topic.quiz && (

            <div className="card content-card">

              <div className="card-header bg-primary text-white">
                Quiz
              </div>

              <div className="card-body">

                {topic.quiz.map(
                  (q, index) => (

                    <div
                      key={index}
                      className="
                      quiz-card
                      card
                      mb-4
                      "
                    >

                      <div className="card-body">

                        <h6>
                          {index + 1}.{" "}
                          {q.question}
                        </h6>

                        <ul>

                          {q.options.map(
                            (
                              option,
                              i
                            ) => (

                              <li key={i}>
                                {option}
                              </li>

                            )
                          )}

                        </ul>

                        <div className="alert alert-success">
                          Correct Answer:
                          {" "}
                          {q.answer}
                        </div>

                      </div>

                    </div>

                  )
                )}

              </div>

            </div>

          )}

          {/* Navigation */}

          <div className="d-flex justify-content-between mb-5">

            {previousTopic ? (

              <Link
                to={`/spring-core/${previousTopic.id}`}
                className="btn btn-outline-primary"
              >
                ← Previous
              </Link>

            ) : (
              <div></div>
            )}

            {nextTopic && (

              <Link
                to={`/spring-core/${nextTopic.id}`}
                className="btn btn-primary"
              >
                Next →
              </Link>

            )}

          </div>

        </div>

      </div>

    </div>
     </MainLayout>
  );
}

export default TopicDetails;