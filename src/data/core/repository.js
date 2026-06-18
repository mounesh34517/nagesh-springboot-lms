const repository = {
  id: 11,

  title: "Repository Annotation",

  level: "Beginner",

  duration: "35 Minutes",

  definition: `
@Repository is a stereotype annotation used to indicate that a class is responsible for database operations.

It acts as the Data Access Layer (DAO Layer).
`,

  objectives: [
    "Understand Repository Layer",
    "Perform Database Operations",
    "Learn DAO Pattern",
    "Separate Persistence Logic"
  ],

  theory: `
Repository Layer communicates directly with the database.

Responsibilities:

1. Insert Data
2. Update Data
3. Delete Data
4. Retrieve Data

@Repository tells Spring that this class is used for database operations.

Spring can automatically translate database exceptions into Spring exceptions.
`,

  architecture: `
Controller
    |
    v
Service
    |
    v
@Repository
    |
    v
MySQL Database
`,

  syntax: `
@Repository
public class StudentRepository {

}
`,

  example: `
@Repository
public class StudentRepository {

    public String saveStudent() {
        return "Student Saved Successfully";
    }
}

@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;

    public void registerStudent() {
        System.out.println(repository.saveStudent());
    }
}
`,

  output: `
Student Saved Successfully
`,

  realtimeUseCase: `
Hospital Management:

PatientRepository

Banking:

AccountRepository

E-Commerce:

ProductRepository
OrderRepository
CustomerRepository
`,

  interviewQuestions: [
    {
      question: "What is @Repository?",
      answer: "A stereotype annotation used for database access classes."
    },
    {
      question: "What layer uses @Repository?",
      answer: "Persistence Layer."
    },
    {
      question: "Can @Repository communicate with MySQL?",
      answer: "Yes."
    },
    {
      question: "What is DAO?",
      answer: "Data Access Object."
    }
  ],

  assignments: [
    "Create ProductRepository.",
    "Create CustomerRepository.",
    "Create EmployeeRepository."
  ],

  quiz: [
    {
      question: "@Repository belongs to which layer?",
      options: [
        "Business",
        "Database",
        "Frontend",
        "Security"
      ],
      answer: "Database"
    }
  ]
};

export default repository;