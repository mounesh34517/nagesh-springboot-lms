const service = {
  id: 10,

  title: "Service Annotation",

  level: "Beginner",

  duration: "30 Minutes",

  definition: `
@Service is a specialized stereotype annotation used to mark a class as a Service Layer component.

It contains the business logic of the application.
`,

  objectives: [
    "Understand Service Layer",
    "Learn @Service Annotation",
    "Separate Business Logic",
    "Implement Layered Architecture"
  ],

  theory: `
In real-world applications we separate code into layers:

Controller Layer
↓
Service Layer
↓
Repository Layer
↓
Database

The Service Layer contains business rules and calculations.

Example:

Student Registration

Controller receives request.
Service validates student data.
Repository stores data into database.

@Service tells Spring that this class contains business logic.
`,

  architecture: `
Client
  |
  v
Controller
  |
  v
@Service
  |
  v
@Repository
  |
  v
Database
`,

  syntax: `
@Service
public class StudentService {

}
`,

  example: `
@Service
public class StudentService {

    public String getMessage() {
        return "Welcome to Spring Service Layer";
    }
}

@Component
public class StudentController {

    @Autowired
    private StudentService service;

    public void display() {
        System.out.println(service.getMessage());
    }
}
`,

  output: `
Welcome to Spring Service Layer
`,

  realtimeUseCase: `
E-Commerce:

ProductService
OrderService
PaymentService
CustomerService

All business logic is written inside service classes.
`,

  interviewQuestions: [
    {
      question: "What is @Service?",
      answer: "A stereotype annotation used for business logic classes."
    },
    {
      question: "Why use Service Layer?",
      answer: "To separate business logic from controllers."
    },
    {
      question: "Is @Service a Spring Bean?",
      answer: "Yes."
    },
    {
      question: "Difference between @Component and @Service?",
      answer: "@Service specifically represents business logic."
    }
  ],

  assignments: [
    "Create EmployeeService.",
    "Create ProductService.",
    "Create OrderService."
  ],

  quiz: [
    {
      question: "@Service belongs to which layer?",
      options: [
        "Database",
        "Business",
        "Presentation",
        "Network"
      ],
      answer: "Business"
    }
  ]
};

export default service;