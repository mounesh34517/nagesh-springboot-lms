const beanLifecycle = {
  id: 12,

  title: "Bean Lifecycle",

  level: "Intermediate",

  duration: "45 Minutes",

  definition: `
Bean Lifecycle describes the stages a Spring Bean goes through from creation to destruction.
`,

  objectives: [
    "Understand Bean Creation",
    "Learn Initialization Methods",
    "Learn Destroy Methods",
    "Understand Bean Lifecycle Flow"
  ],

  theory: `
Every Spring Bean follows a lifecycle.

Phase 1:
Bean Instantiation

Phase 2:
Dependency Injection

Phase 3:
Initialization

Phase 4:
Bean Ready for Use

Phase 5:
Destroy Bean

Spring provides hooks to execute custom logic during initialization and destruction.
`,

  architecture: `
Bean Creation
      |
      v
Dependency Injection
      |
      v
@PostConstruct
      |
      v
Bean Ready
      |
      v
@PreDestroy
      |
      v
Bean Destroyed
`,

  syntax: `
@PostConstruct
public void init() {

}

@PreDestroy
public void destroy() {

}
`,

  example: `
@Component
public class Student {

    public Student() {
        System.out.println("Bean Created");
    }

    @PostConstruct
    public void init() {
        System.out.println("Bean Initialized");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("Bean Destroyed");
    }
}
`,

  output: `
Bean Created
Bean Initialized
Bean Destroyed
`,

  realtimeUseCase: `
Database Connection Pool

@PostConstruct:
Open Connection

@PreDestroy:
Close Connection

Cache Initialization

Resource Cleanup
`,

  interviewQuestions: [
    {
      question: "What is Bean Lifecycle?",
      answer: "The sequence of stages a bean follows from creation to destruction."
    },
    {
      question: "Which annotation runs after bean creation?",
      answer: "@PostConstruct"
    },
    {
      question: "Which annotation runs before bean destruction?",
      answer: "@PreDestroy"
    },
    {
      question: "Why is Bean Lifecycle important?",
      answer: "For initialization and cleanup operations."
    }
  ],

  assignments: [
    "Create Bean with @PostConstruct.",
    "Create Bean with @PreDestroy.",
    "Print lifecycle messages."
  ],

  quiz: [
    {
      question: "Which annotation is used for initialization?",
      options: [
        "@Autowired",
        "@PostConstruct",
        "@Repository",
        "@Service"
      ],
      answer: "@PostConstruct"
    },
    {
      question: "Which annotation executes before bean destruction?",
      options: [
        "@Component",
        "@Autowired",
        "@PreDestroy",
        "@Bean"
      ],
      answer: "@PreDestroy"
    }
  ]
};

export default beanLifecycle;