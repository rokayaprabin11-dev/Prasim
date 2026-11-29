// FAQ accordion on the Contact page.

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What services does Prasim Tech offer?",
    answer:
      "Websites and web applications, SEO and digital marketing, custom software (such as school management and attendance systems) and mobile apps for Android and iOS.",
  },
  {
    question: "How much does a website or software cost?",
    answer:
      "It depends on the scope of the project. After a short call about what you need, you get a free, itemised quote with no obligation.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. After launch we can look after updates, fixes and small changes. Support terms are agreed in the quote.",
  },
  {
    question: "Can I request a custom solution?",
    answer:
      "Yes. Most of our work is built around a specific business. Tell us how you work today and we'll suggest what to build.",
  },
];
