const introduction = {
  id: 1,

  title: "Introduction to Spring Framework",

  level: "Beginner",

  duration: "20 Minutes",

  definition: `
Spring Framework is an open-source lightweight Java framework used to develop enterprise-level applications.

It provides infrastructure support for Java applications and helps developers build loosely coupled, maintainable, scalable, and testable applications.
`,

  objectives: [
    "Understand what Spring Framework is",
    "Learn why Spring is used",
    "Understand enterprise application development",
    "Know the advantages of Spring"
  ],

  theory: `
Before Spring Framework, Java Enterprise applications were developed using EJB (Enterprise Java Beans).

EJB development was complex and required a lot of boilerplate code.

To simplify enterprise development, Rod Johnson introduced the Spring Framework.

Spring provides:
1. Dependency Injection
2. Inversion of Control
3. Transaction Management
4. Security
5. MVC Architecture
6. REST API Support
7. Database Integration

Spring makes Java development easier and faster.
`,

  advantages: [
    "Lightweight",
    "Open Source",
    "Loose Coupling",
    "Easy Testing",
    "Modular Architecture",
    "Powerful Ecosystem",
    "Supports Microservices"
  ],

  architecture: `
Application
     |
     v
Spring Container
     |
     v
Beans / Objects
`,

  syntax: `
ApplicationContext context =
new ClassPathXmlApplicationContext("beans.xml");
`,

  example: `
public class Student {

    public void display() {
        System.out.println("Welcome to Spring Framework");
    }

    public static void main(String[] args) {

        Student student = new Student();

        student.display();
    }
}
`,

  output: `
Welcome to Spring Framework
`,

  realtimeUseCase: `
Amazon, Flipkart, Paytm, Netflix and Banking Applications use Spring Framework for developing scalable enterprise systems.
`,

  interviewQuestions: [
    {
      question: "What is Spring Framework?",
      answer: "Spring is an open-source Java framework used for enterprise application development."
    },
    {
      question: "Who developed Spring Framework?",
      answer: "Rod Johnson."
    },
    {
      question: "Why is Spring popular?",
      answer: "Because it supports loose coupling and Dependency Injection."
    },
    {
      question: "Is Spring lightweight?",
      answer: "Yes."
    },
    {
      question: "What are the major modules of Spring?",
      answer: "Core, MVC, Security, Data JPA, Boot and Cloud."
    }
  ],

  assignments: [
    "Write advantages of Spring Framework.",
    "Explain enterprise applications.",
    "Create a simple Student class and print a message."
  ],

  quiz: [
    {
      question: "Who developed Spring Framework?",
      options: [
        "James Gosling",
        "Rod Johnson",
        "Dennis Ritchie",
        "Guido Van Rossum"
      ],
      answer: "Rod Johnson"
    },
    {
      question: "Spring Framework is?",
      options: [
        "Database",
        "Programming Language",
        "Framework",
        "IDE"
      ],
      answer: "Framework"
    }
  ]
};

export default introduction;