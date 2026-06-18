const ioc = {
  id: 2,

  title: "IOC Container",

  level: "Beginner",

  duration: "30 Minutes",

  definition: `
IOC stands for Inversion of Control.

Instead of creating objects manually, Spring Container creates and manages objects.
`,

  objectives: [
    "Understand IOC",
    "Understand object management",
    "Learn Spring Container"
  ],

  theory: `
Normally developers create objects using new keyword.

Example:

Student student = new Student();

In Spring, the container creates and manages objects.

This process is called Inversion of Control.
`,

  architecture: `
Developer
     |
     X
No Object Creation

Spring Container
     |
     v
Creates Objects
     |
     v
Provides Objects
`,

  syntax: `
ApplicationContext context =
new AnnotationConfigApplicationContext(AppConfig.class);

Student student =
context.getBean(Student.class);
`,

  example: `
@Component
public class Student {

    public void display() {
        System.out.println("IOC Example");
    }
}
`,

  output: `
IOC Example
`,

  realtimeUseCase: `
In Banking Applications thousands of objects are managed by Spring Container automatically.
`,

  interviewQuestions: [
    {
      question: "What is IOC?",
      answer: "Inversion of Control is a design principle where object creation is handled by Spring Container."
    },
    {
      question: "What is IOC Container?",
      answer: "A container that creates and manages Spring Beans."
    }
  ],

  assignments: [
    "Explain IOC in your own words.",
    "Create Student bean."
  ]
};

export default ioc;