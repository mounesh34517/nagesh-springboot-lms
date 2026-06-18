const autowired = {
  id: 7,

  title: "Autowired Annotation",

  level: "Intermediate",

  duration: "35 Minutes",

  definition: `
@Autowired is a Spring Annotation used to automatically inject dependencies into a bean.

Instead of manually creating objects using the new keyword, Spring automatically finds and injects the required bean.
`,

  objectives: [
    "Understand Autowired Annotation",
    "Learn Automatic Dependency Injection",
    "Reduce Boilerplate Code",
    "Implement Loose Coupling"
  ],

  theory: `
Before Spring:

Engine engine = new Engine();

Developers manually create dependencies.

With Spring:

@Autowired
private Engine engine;

Spring Container automatically searches for Engine Bean and injects it.

@Autowired can be used on:

1. Fields
2. Constructors
3. Setter Methods

Most Recommended:
Constructor Injection
`,

  architecture: `
Spring Container
       |
       v
Find Engine Bean
       |
       v
Inject into Car Bean
       |
       v
Car Ready to Use
`,

  syntax: `
@Component
public class Car {

    @Autowired
    private Engine engine;

}
`,

  example: `
@Component
public class Engine {

    public String start() {
        return "Engine Started";
    }
}

@Component
public class Car {

    @Autowired
    private Engine engine;

    public void drive() {
        System.out.println(engine.start());
        System.out.println("Car Running");
    }
}
`,

  output: `
Engine Started
Car Running
`,

  realtimeUseCase: `
OrderService automatically receives PaymentService.

@Autowired
private PaymentService paymentService;

Used in E-Commerce Applications.
`,

  interviewQuestions: [
    {
      question: "What is @Autowired?",
      answer: "A Spring annotation used for automatic dependency injection."
    },
    {
      question: "Where can @Autowired be used?",
      answer: "Fields, Constructors and Setter Methods."
    },
    {
      question: "What happens if no matching bean is found?",
      answer: "Spring throws NoSuchBeanDefinitionException."
    },
    {
      question: "Which Autowiring approach is recommended?",
      answer: "Constructor Injection."
    }
  ],

  assignments: [
    "Create Engine and Car using @Autowired.",
    "Create Student and Address classes.",
    "Inject Service into Controller."
  ],

  quiz: [
    {
      question: "Purpose of @Autowired?",
      options: [
        "Database Connection",
        "Dependency Injection",
        "Exception Handling",
        "Bean Scope"
      ],
      answer: "Dependency Injection"
    }
  ]
};

export default autowired;