const constructorInjection = {
  id: 4,

  title: "Constructor Injection",

  level: "Beginner",

  duration: "35 Minutes",

  definition: `
Constructor Injection is a type of Dependency Injection where dependencies are provided through the constructor of a class.
`,

  objectives: [
    "Understand Constructor Injection",
    "Learn how Spring injects dependencies using constructors",
    "Create loosely coupled applications"
  ],

  theory: `
In Constructor Injection, required objects are passed as constructor parameters.

Advantages:
1. Mandatory dependencies are ensured.
2. Objects become immutable.
3. Better for testing.
4. Recommended by Spring Team.

Instead of:

Engine engine = new Engine();

Spring automatically injects Engine into Car using constructor.
`,

  architecture: `
Spring Container
        |
        v
Creates Engine Object
        |
        v
Passes Engine to Car Constructor
        |
        v
Car Object Created
`,

  syntax: `
@Component
public class Car {

    private Engine engine;

    @Autowired
    public Car(Engine engine){
        this.engine = engine;
    }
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

    private Engine engine;

    @Autowired
    public Car(Engine engine) {
        this.engine = engine;
    }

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
In Banking Applications, AccountService may receive AccountRepository through Constructor Injection.
`,

  interviewQuestions: [
    {
      question: "What is Constructor Injection?",
      answer: "Dependencies are injected through class constructors."
    },
    {
      question: "Why is Constructor Injection preferred?",
      answer: "Because mandatory dependencies are guaranteed."
    },
    {
      question: "Can Spring perform Constructor Injection automatically?",
      answer: "Yes, using @Autowired."
    }
  ],

  assignments: [
    "Create Student and Address classes using Constructor Injection.",
    "Inject Book object into Library class.",
    "Create Employee and Department classes."
  ],

  quiz: [
    {
      question: "Which injection type is recommended by Spring?",
      options: [
        "Setter Injection",
        "Field Injection",
        "Constructor Injection",
        "XML Injection"
      ],
      answer: "Constructor Injection"
    }
  ]
};

export default constructorInjection;