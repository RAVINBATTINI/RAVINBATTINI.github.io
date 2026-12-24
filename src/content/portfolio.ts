/**
 * Everything written on the site lives in this file.
 * Edit the text here; the layout picks it up automatically.
 * A field left as "" (or an empty list) is simply not shown.
 */

export const profile = {
  name: "Ravin Battini",
  firstName: "Ravin",
  lastName: "Battini",
  brandLine: "Building the unexpected.",
  roles: ["Computer Science and Engineering Student", "Aspiring Developer", "Technology Enthusiast"],
  supportingLine: "Curious by nature. Driven by ideas. Always exploring what comes next.",
  introduction:
    "I'm Ravin Battini, a Computer Science and Engineering student interested in technology, artificial intelligence and building meaningful digital experiences.",
  location: "Telangana, India",
} as const;

export const contact = {
  email: "ravinbattini1011@gmail.com",
  github: "https://github.com/RAVINBATTINI",
  githubHandle: "RAVINBATTINI",
  instagram: "https://www.instagram.com/rawinn_____028/",
  instagramHandle: "@rawinn_____028",
  whatsapp: "https://wa.me/919491802404",
  whatsappLabel: "+91 94918 02404",
} as const;

export const sections = [
  {
    id: "about",
    number: "01",
    label: "About",
    heading: "The mind behind the journey.",
    intro: "Not just interested in technology. Curious about what makes it possible.",
  },
  {
    id: "education",
    number: "02",
    label: "Education",
    heading: "Where the journey begins.",
    intro: "Every step is a foundation for something bigger.",
  },
  {
    id: "projects",
    number: "03",
    label: "Projects",
    heading: "Ideas, turned into reality.",
    intro: "An idea becomes interesting when you bring it to life.",
  },
  {
    id: "skills",
    number: "04",
    label: "Foundation",
    heading: "The foundations I build on.",
    intro: "Learning the fundamentals. Developing the mindset.",
  },
  {
    id: "exploring",
    number: "05",
    label: "Exploring",
    heading: "The next chapter is under construction.",
    intro: "Always learning. Always looking beyond the familiar.",
  },
  {
    id: "beyond",
    number: "06",
    label: "Beyond the screen",
    heading: "Curiosity doesn't end at code.",
    intro: "Technology isn't my only curiosity.",
  },
  {
    id: "vision",
    number: "07",
    label: "Vision",
    heading: "A vision beyond today.",
    intro: "I'm not here just to follow technology. I want to build with it.",
  },
  {
    id: "drive",
    number: "08",
    label: "What drives me",
    heading: "Think beyond the obvious.",
    intro: "Learn beyond the familiar. Create beyond expectations.",
  },
  {
    id: "connect",
    number: "09",
    label: "Connect",
    heading: "Every connection starts somewhere.",
    intro: "Good ideas grow when people connect.",
  },
] as const;

export type Section = (typeof sections)[number];
export type SectionId = Section["id"];

export function isSectionId(value: unknown): value is SectionId {
  return typeof value === "string" && sections.some((s) => s.id === value);
}

/* 01 — About */
export const about = {
  paragraphs: [
    "I'm Ravin Battini, a Computer Science and Engineering student at Kamala Institute of Technology and Science.",
    "I'm curious about computers, artificial intelligence and the way technology shapes the world around us.",
    "I enjoy understanding how things work, exploring unfamiliar ideas and discovering opportunities to create something meaningful.",
  ],
  closing: "For me, curiosity is more than an interest. It is the starting point of every new journey.",
  facets: [
    {
      title: "Background",
      text: "A B.Tech student in Computer Science and Engineering at KITS, Telangana.",
    },
    {
      title: "Interests",
      text: "Computers, artificial intelligence and the way technology shapes the world.",
    },
    {
      title: "How I learn",
      text: "I start by understanding how things work, then explore the ideas I don't know yet.",
    },
    {
      title: "Personality",
      text: "Curious, open to the unfamiliar and drawn to creating something meaningful.",
    },
  ],
};

/* 02 — Education */
export const education = {
  paragraphs: [
    "I'm currently pursuing a Bachelor of Technology in Computer Science and Engineering at Kamala Institute of Technology and Science (KITS), Telangana.",
    "My academic journey gives me the opportunity to explore programming, computing fundamentals, logical thinking and the foundations of software development.",
    "I see education as more than a qualification. It is a continuous process of developing knowledge, perspective and the ability to solve problems.",
  ],
  areas: [
    "Programming",
    "Computing fundamentals",
    "Logical thinking",
    "Foundations of software development",
  ],
  /**
   * Timeline, earliest first. Fill in the empty fields to show an entry.
   * An entry without an institution stays hidden.
   */
  timeline: [
    { stage: "School education", qualification: "", institution: "", place: "", period: "" },
    {
      stage: "Previous academic qualification",
      qualification: "",
      institution: "",
      place: "",
      period: "",
    },
    {
      stage: "College education",
      qualification: "B.Tech in Computer Science and Engineering",
      institution: "Kamala Institute of Technology and Science (KITS)",
      place: "Singapur, Huzurabad, Telangana, India",
      period: "Currently pursuing",
    },
  ],
  graduationYear: "", // e.g. "2029" — shown at the end of the timeline when filled in
};

/* 03 — Projects */
export type Project = {
  id: string;
  name: string;
  kind: string;
  status: string;
  intro: string;
  description: string[];
  problem: string;
  purpose: string;
  features: string[];
  technologies: string[];
  contribution: string;
  learned: string[];
  liveUrl: string;
  githubUrl: string;
  image: "kits-timetable" | "";
  imageAlt: string;
};

export const projects: Project[] = [
  {
    id: "kits-timetable-manager",
    name: "KITS Timetable Manager",
    kind: "Web project",
    status: "Ongoing",
    intro:
      "An academic scheduling platform designed to simplify the complexity of college timetables.",
    description: [
      "KITS Timetable Manager is a project focused on simplifying academic timetable creation and management in a college environment.",
      "The project explores how digital tools can make academic scheduling more organized and accessible.",
      "It is an ongoing learning experience that has helped me understand practical web development, application structure and problem-solving.",
    ],
    problem: "Creating and managing a college timetable is complex and hard to keep organized.",
    purpose:
      "To explore how digital tools can make academic scheduling more organized and accessible.",
    // Taken from the live project's own home page.
    features: [
      "Separate entry points for department coordinators, administrators, and students and faculty.",
      "Students and faculty can view the published timetable without logging in.",
    ],
    technologies: [], // add the technologies once you want them listed
    contribution: "Created and designed by me, as credited on the live project.",
    learned: ["Practical web development", "Application structure", "Problem-solving"],
    liveUrl: "https://ravinbattini.github.io/KITSTIMETABLEMANGER",
    githubUrl: "",
    image: "kits-timetable",
    imageAlt: "Home screen of the KITS Timetable Planner with three ways to continue",
  },
  {
    id: "student-database-management",
    name: "Student Database Management",
    kind: "Console application",
    status: "Early project",
    intro: "A programming project built around the fundamentals of managing student information.",
    description: [
      "A C programming console application created to explore programming fundamentals and basic student record management.",
      "This project represents my early experience with programming logic, structured data and building practical applications.",
    ],
    problem: "Keeping basic student records structured and manageable.",
    purpose: "To explore programming fundamentals through a practical, record-keeping program.",
    features: [], // add verified features here
    technologies: ["C"],
    contribution: "", // add a line about your role here
    learned: ["Programming logic", "Structured data", "Building practical applications"],
    liveUrl: "",
    githubUrl: "",
    image: "",
    imageAlt: "",
  },
];

/* 04 — Skills */
export const skills = {
  note: "No percentages and no ratings. Simply the tools I work with today.",
  groups: [
    { title: "Programming", items: ["C Programming"] },
    { title: "Enterprise software", items: ["SAP"] },
    {
      title: "Productivity",
      items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
    },
  ],
};

/* 05 — Currently exploring */
export const exploring = {
  paragraphs: [
    "I'm interested in exploring modern development technologies and understanding how they work together.",
    "My curiosity extends towards artificial intelligence, web development and the possibilities of building intelligent digital products.",
    "I want to keep learning, experimenting and gradually turn new knowledge into practical projects.",
  ],
  note: "These are learning interests, not finished skills.",
  items: [
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "Git and GitHub",
    "AI integration in web development",
    "Building AI-powered projects",
  ],
};

/* 06 — Beyond the screen */
export const beyond = {
  paragraphs: [
    "Beyond programming and computers, I enjoy exploring Indian history and listening to podcasts about intelligence agencies such as the CIA and RAW.",
    "I'm interested in history, strategic thinking, world events and understanding the stories behind major developments.",
    "These interests allow me to explore perspectives beyond technology and look at the world with curiosity.",
  ],
  columns: [
    { title: "Indian history", text: "Exploring the past and the stories that shaped it." },
    {
      title: "Intelligence podcasts",
      text: "Listening to podcasts about agencies such as the CIA and RAW.",
    },
    {
      title: "Strategy and world events",
      text: "Understanding the thinking behind major developments.",
    },
  ],
};

/* 07 — Vision */
export const vision = {
  paragraphs: [
    "My ambition is to begin my professional career at a product-based technology company.",
    "I want to gain practical experience, work alongside talented people and understand how large-scale software systems are designed.",
    "My long-term goal is to grow into a System Architect and develop the ability to design reliable, meaningful and scalable systems.",
  ],
  closing:
    "I understand that ambition requires patience, learning and consistent effort. I'm focused on building the foundation for that future.",
  path: [
    { step: "Now", title: "Building the foundation", text: "Learning, practising and staying consistent." },
    {
      step: "Next",
      title: "A product-based technology company",
      text: "Where I hope to begin my career and gain practical experience.",
    },
    {
      step: "Long term",
      title: "System Architect",
      text: "Designing reliable, meaningful and scalable systems.",
    },
  ],
};

/* 08 — What drives me */
export const drive = {
  paragraphs: [
    "I'm motivated by curiosity, continuous improvement and the opportunity to create something of my own.",
    "I enjoy taking responsibility, working with people and encouraging others.",
    "I want to keep developing not just my technical knowledge, but also the way I think, approach problems and work with people.",
  ],
  statement:
    "Being willing to learn, accepting challenges and staying consistent matter more than pretending to know everything.",
  values: [
    { title: "Curiosity", text: "The reason I start." },
    { title: "Improvement", text: "A little better, continuously." },
    { title: "Responsibility", text: "I enjoy taking ownership." },
    { title: "People", text: "Working with others and encouraging them." },
    { title: "Consistency", text: "Showing up, even when it is hard." },
  ],
};

/* 09 — Connect */
export const connect = {
  invitation: "If something here made you curious, I'd be glad to hear from you.",
  closing: ["Every journey has a beginning. This is mine.", "Thank you for taking a moment to explore my world."],
};

export const site = {
  title: "Ravin Battini — Building the Unexpected",
  description:
    "The portfolio of Ravin Battini, a Computer Science and Engineering student exploring technology, artificial intelligence and meaningful digital experiences.",
};

/* Small labels used on buttons and links */
export const ui = {
  explore: "Explore my world",
  scroll: "Scroll",
  worldEyebrow: "Nine ways in",
  worldHeading: "Choose where to begin.",
  open: "Open",
  close: "Close",
  menu: "Menu",
  next: "Next",
  backToProjects: "All projects",
  viewLive: "View live project",
  viewCode: "View on GitHub",
  viewProject: "View project",
  backToTop: "Back to top",
  footerNote: "This portfolio grows as I learn.",
};
