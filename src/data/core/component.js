const component = {
  id: 9,

  title: "Component Annotation",

  level: "Beginner",

  duration: "25 Minutes",

  definition: `
@Component is a stereotype annotation used to declare a class as a Spring Bean.

Spring automatically detects classes marked with @Component during component scanning.
`,

  objectives: [
    "Understand Component Annotation",
    "Create Spring Beans",
    "Learn Component Scanning"
  ],

  theory: `
Without Spring:

Student student =
new Student();

With Spring:

@Component
public class Student {

}

Spring automatically creates and manages the Student object.

@Component belongs to Spring's Stereotype Annotations.

Other Stereotype Annotations:

1. @Component
2. @Service
3. @Repository
4. @Controller
`,

  architecture: `
@Component
      |
      v
Spring Scan
      |
      v
Create Bean
      |
      v
Store in IOC Container
`,

  syntax: `
@Component
public class Student {

}
`,

  example: `
import org.springframework.stereotype.Component;

@Component
public class Student {

    public void display() {
        System.out.println("Student Bean Created");
    }
}
    @Configuration
@ComponentScan("com.app")
public class AppConfig {

}
public class Main {

    public static void main(String[] args) {

        ApplicationContext context =
        new AnnotationConfigApplicationContext(AppConfig.class);

        Student student =
        context.getBean(Student.class);

        student.display();
    }
}
`,

  output: `
Student Bean Created
`,

  realtimeUseCase: `
Utility Classes

Email Utilities

Payment Utilities

Logging Components

Common Helper Classes
`,

  interviewQuestions: [
    {
      question: "What is @Component?",
      answer: "A stereotype annotation used to create Spring Beans."
    },
    {
      question: "What is Component Scanning?",
      answer: "Spring automatically searches and registers beans."
    },
    {
      question: "Difference between @Component and @Service?",
      answer: "@Service is specialized for business logic."
    },
    {
      question: "Which package performs scanning?",
      answer: "Package specified in @ComponentScan."
    }
  ],

  assignments: [
    "Create Student Bean.",
    "Create Employee Bean.",
    "Create Product Bean and display details."
  ],

  quiz: [
    {
      question: "@Component creates?",
      options: [
        "Database",
        "Bean",
        "Table",
        "API"
      ],
      answer: "Bean"
    },
    {
      question: "Spring automatically detects beans using?",
      options: [
        "@RequestMapping",
        "@Autowired",
        "@ComponentScan",
        "@PathVariable"
      ],
      answer: "@ComponentScan"
    }
  ]
};

export default component;