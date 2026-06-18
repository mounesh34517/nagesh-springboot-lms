const beanScope = {
  id: 6,

  title: "Bean Scope",

  level: "Intermediate",

  duration: "40 Minutes",

  definition: `
Bean Scope defines how many instances of a Spring Bean will be created inside the Spring Container.
`,

  objectives: [
    "Understand Bean Scope",
    "Learn Singleton Scope",
    "Learn Prototype Scope",
    "Understand Bean Lifecycle"
  ],

  theory: `
Spring creates objects called Beans.

Bean Scope determines:

How many objects should Spring create?

Spring provides multiple scopes:

1. Singleton
2. Prototype
3. Request
4. Session
5. Application
6. WebSocket

Most commonly used:

Singleton → One object

Prototype → Multiple objects
`,

  architecture: `
Spring Container
        |
        +------ Singleton Bean
        |          |
        |          +--> Same Object
        |
        +------ Prototype Bean
                   |
                   +--> New Object Every Time
`,

  syntax: `
@Component
@Scope("singleton")
public class Student {

}
@Component
@Scope("prototype")
public class Employee {

}
`,

  example: `
@Component
@Scope("singleton")
public class Student {

}

public class Main {

    public static void main(String[] args) {

        Student s1 =
        context.getBean(Student.class);

        Student s2 =
        context.getBean(Student.class);

        System.out.println(s1 == s2);
    }
}
`,

  output: `
true
`,

  realtimeUseCase: `
Singleton:
Database Connection Service

Prototype:
Shopping Cart Object
`,

  interviewQuestions: [
    {
      question: "What is Bean Scope?",
      answer: "It defines the lifecycle and number of bean instances."
    },
    {
      question: "What is Singleton Scope?",
      answer: "Only one object is created."
    },
    {
      question: "What is Prototype Scope?",
      answer: "A new object is created every time."
    },
    {
      question: "What is the default scope in Spring?",
      answer: "Singleton."
    }
  ],

  assignments: [
    "Create Singleton Bean.",
    "Create Prototype Bean.",
    "Compare object references."
  ],

  quiz: [
    {
      question: "Default Bean Scope in Spring?",
      options: [
        "Request",
        "Session",
        "Singleton",
        "Prototype"
      ],
      answer: "Singleton"
    },
    {
      question: "Prototype scope creates?",
      options: [
        "One Object",
        "Many Objects",
        "No Object",
        "Static Object"
      ],
      answer: "Many Objects"
    }
  ]
};

export default beanScope;