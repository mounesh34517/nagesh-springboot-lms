const dependencyInjection = {
  id: 3,

  title: "Dependency Injection",

  level: "Beginner",

  duration: "40 Minutes",

  definition: `
Dependency Injection is the process of providing required objects to another object by Spring Container.
`,

  objectives: [
    "Understand Dependency Injection",
    "Reduce Tight Coupling",
    "Improve Maintainability"
  ],

  theory: `
Consider:

Car needs Engine.

Engine is a dependency of Car.

Instead of creating Engine inside Car, Spring injects Engine automatically.
`,

  architecture: `
Engine
   |
Injected By Spring
   |
   v
Car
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
    }
}
`,

  output: `
Engine Started
`,

  realtimeUseCase: `
E-Commerce systems inject PaymentService into OrderService.
`,

  interviewQuestions: [
    {
      question: "What is Dependency Injection?",
      answer: "Providing dependencies from outside instead of creating them manually."
    }
  ],

  assignments: [
    "Create Customer and Address classes using DI."
  ]
};

export default dependencyInjection;