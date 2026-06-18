const qualifier = {
  id: 8,

  title: "Qualifier Annotation",

  level: "Intermediate",

  duration: "30 Minutes",

  definition: `
@Qualifier is used when multiple beans of the same type exist in the Spring Container.

It helps Spring identify exactly which bean should be injected.
`,

  objectives: [
    "Understand Bean Ambiguity",
    "Learn @Qualifier Annotation",
    "Inject Specific Beans"
  ],

  theory: `
Consider:

EmailService
SMSService

Both implement NotificationService.

Spring gets confused because multiple beans are available.

Solution:

@Qualifier

This tells Spring exactly which bean to inject.
`,

  architecture: `
NotificationService
      |
      +---- EmailService
      |
      +---- SMSService

@Autowired
@Qualifier("emailService")

Inject EmailService
`,

  syntax: `
@Autowired
@Qualifier("emailService")
private NotificationService notificationService;
`,

  example: `
public interface NotificationService {

    void send();
}

@Component
public class EmailService
implements NotificationService {

    public void send() {
        System.out.println("Email Sent");
    }
}

@Component
public class SMSService
implements NotificationService {

    public void send() {
        System.out.println("SMS Sent");
    }
}

@Component
public class Customer {

    @Autowired

    @Qualifier("emailService")
    private NotificationService service;

    public void notifyCustomer() {
        service.send();
    }
}
`,

  output: `
Email Sent
`,

  realtimeUseCase: `
Payment Gateway Selection:

PaytmService
PhonePeService
RazorpayService

Spring injects the required payment service using @Qualifier.
`,

  interviewQuestions: [
    {
      question: "Why is @Qualifier used?",
      answer: "To resolve ambiguity when multiple beans of same type exist."
    },
    {
      question: "Can @Qualifier work without @Autowired?",
      answer: "Usually used together with @Autowired."
    },
    {
      question: "What problem does @Qualifier solve?",
      answer: "Multiple bean conflict."
    }
  ],

  assignments: [
    "Create Vehicle interface.",
    "Implement Car and Bike classes.",
    "Inject Bike using @Qualifier."
  ],

  quiz: [
    {
      question: "When is @Qualifier needed?",
      options: [
        "Single Bean",
        "Multiple Beans",
        "No Bean",
        "Static Bean"
      ],
      answer: "Multiple Beans"
    }
  ]
};

export default qualifier;