export interface LearningPlatformFaqItem {
  question: string;
  answer: string;
}

export const LEARNING_PLATFORM_FAQS: LearningPlatformFaqItem[] = [
  {
    question: 'How much does custom learning platform development cost?',
    answer:
      'The investment depends on platform complexity, user volume, course structure, integrations, video delivery requirements and security controls. We assess the requirements before preparing a project proposal.',
  },
  {
    question: 'Can you build an alternative to Skool?',
    answer:
      'Yes. We can develop a custom learning and membership platform with capabilities such as student dashboards, courses, community features, subscriptions, administration and protected video delivery. The scope is tailored to your business rather than simply copying another platform.',
  },
  {
    question: 'Can you migrate our existing courses and students?',
    answer:
      'We can assess and migrate supported course content, student information and membership data where export permissions and technical capabilities allow it.',
  },
  {
    question: 'Can you prevent students from downloading or leaking courses?',
    answer:
      'We can implement protected video delivery, expiring playback access, dynamic watermarking, account controls and monitoring. No technology can completely eliminate screen recording or unauthorized redistribution.',
  },
  {
    question: 'Can we own the platform and its source code?',
    answer:
      'We can structure projects around client ownership of agreed custom-developed source code and deliverables, subject to the contract and third-party software licenses.',
  },
  {
    question: 'Can the platform integrate with Stripe and our CRM?',
    answer:
      'Yes, subject to API availability and provider compatibility. We can integrate payment systems, CRM, email marketing, analytics and other business applications.',
  },
  {
    question: 'Can the platform support thousands of students?',
    answer:
      'We can architect the platform for your expected user base and growth requirements. Infrastructure, load testing and capacity planning are defined during solution design.',
  },
  {
    question: 'Do you provide ongoing maintenance?',
    answer:
      'Yes. We offer ongoing engineering support, monitoring, security updates, maintenance and platform improvements under a defined support agreement.',
  },
  {
    question: 'Can we launch alongside Skool or another existing platform?',
    answer:
      'Yes. A parallel rollout can reduce migration risk and let you validate the new experience with a selected group before a broader transition.',
  },
  {
    question: 'How long does development take?',
    answer:
      'Timelines depend on functionality, integrations, content volume and security requirements. A scoped implementation roadmap is provided after discovery.',
  },
];
