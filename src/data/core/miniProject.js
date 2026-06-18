const miniProject = {
  id: 14,

  title: "Spring Core Mini Project - Student Management System",

  level: "Project",

  duration: "90 Minutes",

  definition: `
This mini project demonstrates all major Spring Core concepts including:

1. IOC Container
2. Dependency Injection
3. @Component
4. @Service
5. @Repository
6. @Autowired
7. Layered Architecture

Students will learn how real-world applications are structured.
`,

  objectives: [
    "Implement Spring Core Concepts",
    "Understand Layered Architecture",
    "Perform Student Operations",
    "Build Real-Time Project Structure"
  ],

  theory: `
Project Flow:

User
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
Database

Controller:
Handles Requests

Service:
Business Logic

Repository:
Database Operations

Spring Container:
Creates and Injects Objects
`,

  architecture: `
StudentController
        |
        v
StudentService
        |
        v
StudentRepository
        |
        v
Student Data
`,

  projectStructure: `
src/main/java

com.app

├── config
│     AppConfig.java
│
├── controller
│     StudentController.java
│
├── service
│     StudentService.java
│
├── repository
│     StudentRepository.java
│
├── model
│     Student.java
│
└── Main.java
`,

  modelClass: `
public class Student {

    private int id;
    private String name;

    public Student(int id,String name){
        this.id=id;
        this.name=name;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
`,

  repositoryCode: `
@Repository
public class StudentRepository {

    public void saveStudent(Student student) {

        System.out.println(
        "Student Saved : "
        + student.getName());

    }
}
`,

  serviceCode: `
@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;

    public void registerStudent(Student student) {

        repository.saveStudent(student);

    }
}
`,

  controllerCode: `
@Component
public class StudentController {

    @Autowired
    private StudentService service;

    public void addStudent() {

        Student student =
        new Student(101,"Nagesh");

        service.registerStudent(student);
    }
}
`,

  configCode: `
@Configuration

@ComponentScan("com.app")

public class AppConfig {

}
`,

  mainClass: `
public class Main {

    public static void main(String[] args) {

        ApplicationContext context =

        new AnnotationConfigApplicationContext(
        AppConfig.class);

        StudentController controller =

        context.getBean(
        StudentController.class);

        controller.addStudent();
    }
}
`,

  output: `
Student Saved : Nagesh
`,

  realtimeUseCase: `
College Management System

Hospital Management System

Employee Management System

Training Institute Management System

All follow the same layered architecture.
`,

  interviewQuestions: [
    {
      question: "What layers are present in this project?",
      answer: "Controller, Service and Repository."
    },
    {
      question: "Why use Layered Architecture?",
      answer: "To separate responsibilities and improve maintainability."
    },
    {
      question: "Where is business logic written?",
      answer: "Inside Service Layer."
    },
    {
      question: "Which layer communicates with the database?",
      answer: "Repository Layer."
    },
    {
      question: "Which Spring Core concepts are used?",
      answer: "@Component, @Service, @Repository, @Autowired, IOC and DI."
    }
  ],

  assignments: [
    "Add Update Student feature.",
    "Add Delete Student feature.",
    "Add View Student feature.",
    "Create Employee Management Project.",
    "Create Product Management Project."
  ],

  quiz: [
    {
      question: "Which layer contains business logic?",
      options: [
        "Controller",
        "Service",
        "Repository",
        "Model"
      ],
      answer: "Service"
    },
    {
      question: "Which layer communicates with database?",
      options: [
        "Controller",
        "Service",
        "Repository",
        "Configuration"
      ],
      answer: "Repository"
    }
  ]
};

export default miniProject;