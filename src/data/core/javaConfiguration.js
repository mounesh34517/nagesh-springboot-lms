const javaConfiguration = {
  id: 13,

  title: "Java Based Configuration",

  level: "Intermediate",

  duration: "50 Minutes",

  definition: `
Java Based Configuration is a way of configuring Spring applications using Java classes and annotations instead of XML files.

It makes applications more type-safe, maintainable, and easier to manage.
`,

  objectives: [
    "Understand Java Based Configuration",
    "Learn @Configuration Annotation",
    "Learn @Bean Annotation",
    "Replace XML Configuration",
    "Create Spring Beans using Java Classes"
  ],

  theory: `
Initially Spring applications were configured using XML files.

Example:

<bean id="student"
class="com.app.Student"/>

Managing large XML files became difficult.

Spring introduced Java Based Configuration.

Important Annotations:

1. @Configuration
2. @Bean
3. @ComponentScan

Benefits:

1. No XML
2. Type Safety
3. Easy Refactoring
4. Better Readability
5. Easy Maintenance

Nowadays most Spring Boot applications use Java Configuration.
`,

  architecture: `
@Configuration
       |
       v
@Bean Methods
       |
       v
Spring Container
       |
       v
Bean Creation
`,

  syntax: `
@Configuration
public class AppConfig {

    @Bean
    public Student student() {
        return new Student();
    }
}
`,

  example: `
public class Student {

    public void display() {
        System.out.println("Student Bean Created");
    }
}
    @Configuration
public class AppConfig {

    @Bean
    public Student student() {
        return new Student();
    }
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
E-Commerce Applications

@Configuration
public class SecurityConfig

@Configuration
public class DatabaseConfig

@Configuration
public class AppConfig

All modern Spring Boot projects use Java Configuration.
`,

  interviewQuestions: [
    {
      question: "What is Java Based Configuration?",
      answer: "Configuring Spring Beans using Java classes instead of XML."
    },
    {
      question: "What is @Configuration?",
      answer: "Marks a class as a Spring Configuration class."
    },
    {
      question: "What is @Bean?",
      answer: "Creates and registers a Spring Bean."
    },
    {
      question: "Why is Java Configuration preferred?",
      answer: "It is easier to maintain and provides type safety."
    },
    {
      question: "Can Java Configuration replace XML?",
      answer: "Yes."
    }
  ],

  assignments: [
    "Create Employee Bean using @Bean.",
    "Create Product Bean using Java Configuration.",
    "Replace XML configuration with Java Configuration."
  ],

  quiz: [
    {
      question: "Which annotation marks a configuration class?",
      options: [
        "@Component",
        "@Configuration",
        "@Autowired",
        "@Repository"
      ],
      answer: "@Configuration"
    },
    {
      question: "Which annotation creates a bean manually?",
      options: [
        "@Service",
        "@Bean",
        "@ComponentScan",
        "@PostConstruct"
      ],
      answer: "@Bean"
    }
  ]
};

export default javaConfiguration;