const setterInjection = {
  id: 5,

  title: "Setter Injection",

  level: "Beginner",

  duration: "30 Minutes",

  definition: `
Setter Injection is a type of Dependency Injection where dependencies are injected using setter methods.
`,

  objectives: [
    "Understand Setter Injection",
    "Learn setter-based dependency injection",
    "Understand optional dependencies"
  ],

  theory: `
In Setter Injection, Spring first creates the object and then calls setter methods to inject dependencies.

Advantages:
1. Easy to understand
2. Supports optional dependencies
3. Flexible object creation

Disadvantages:
1. Dependency may remain null
2. Not suitable for mandatory dependencies
`,

  architecture: `
Create Object
      |
      v
Call Setter Method
      |
      v
Inject Dependency
`,

  syntax: `
@Component
public class Student {

    private Address address;

    @Autowired
    public void setAddress(Address address) {
        this.address = address;
    }
}
`,

  example: `
@Component
public class Address {

    public String city() {
        return "Hyderabad";
    }
}

@Component
public class Student {

    private Address address;

    @Autowired
    public void setAddress(Address address) {
        this.address = address;
    }

    public void show() {
        System.out.println(address.city());
    }
}
`,

  output: `
Hyderabad
`,

  realtimeUseCase: `
NotificationService can optionally receive EmailService using Setter Injection.
`,

  interviewQuestions: [
    {
      question: "What is Setter Injection?",
      answer: "Dependencies are injected through setter methods."
    },
    {
      question: "When should Setter Injection be used?",
      answer: "For optional dependencies."
    },
    {
      question: "Which is better: Constructor or Setter Injection?",
      answer: "Constructor Injection for mandatory dependencies."
    }
  ],

  assignments: [
    "Create Customer and Address using Setter Injection.",
    "Inject Department into Employee.",
    "Display Employee Department details."
  ],

  quiz: [
    {
      question: "Setter Injection uses?",
      options: [
        "Constructors",
        "Getter Methods",
        "Setter Methods",
        "Interfaces"
      ],
      answer: "Setter Methods"
    }
  ]
};

export default setterInjection;