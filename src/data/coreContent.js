const coreContent = {
  1: {
    title: "Introduction to Spring Framework",

    definition:
      "Spring Framework is an open-source Java framework used to develop enterprise applications.",

    objective: [
      "Understand Spring Framework",
      "Know advantages of Spring",
      "Understand enterprise applications"
    ],

    syntax:
`ApplicationContext context =
new ClassPathXmlApplicationContext("beans.xml");`,

    explanation:
`Spring Framework provides infrastructure support
for developing Java applications.

It removes boilerplate code and promotes loose coupling.`,

    realtime:
`Amazon, Flipkart, Paytm, Banking Systems and
Hospital Management Systems use Spring.`,

    example:
`public class Student {

   public void display() {
      System.out.println("Welcome Spring");
   }

}`,

    output:
`Welcome Spring`,

    interview: [
      {
        q: "What is Spring Framework?",
        a: "Spring is a lightweight Java framework."
      },
      {
        q: "Why Spring is popular?",
        a: "Because it supports DI and loose coupling."
      }
    ],

    assignments: [
      "Write advantages of Spring",
      "Create Student class",
      "Print Welcome Spring"
    ]
  }
};

export default coreContent;