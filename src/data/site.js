export const site = {
  name: "Amal Albonni",
  role: "Creative Designer & Front-End Developer",
  github: "https://github.com/amalalbonni",
  githubLabel: "amalalbonni",
  // Leave empty until a real address exists. A mailto link is rendered when set.
  email: "",
};

export const externalProps = {
  target: "_blank",
  rel: "noreferrer noopener",
};

export const navItems = [
  { href: "#about", id: "about", label: "About" },
  { href: "#expertise", id: "expertise", label: "Expertise" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export const hero = {
  label: "Creative Designer & Front-End Developer",
  lines: [
    "Designing digital",
    "experiences.",
    { text: "Building them", italic: true },
    { text: "with purpose.", italic: true, accent: true },
  ],
  support:
    "I combine creative design thinking with front-end development to create distinctive, engaging, and responsive digital experiences.",
};

export const about = {
  title: "A communications engineer working in design and front-end development.",
  body: "I hold a degree in Communications Engineering and have transitioned into web development and digital design, working across front-end development and WordPress.",
  pull: "I enjoy bringing together creative thinking, visual design, and technical implementation to create beautiful, functional, and responsive digital experiences.",
  facts: [
    { label: "Degree", value: "Communications Engineering" },
    { label: "Path", value: "Web development and digital design" },
    { label: "Practice", value: "Front-end development and WordPress" },
    { label: "Method", value: "Creative thinking, visual design, and technical implementation" },
  ],
};

export const expertise = [
  {
    index: "01",
    title: "Front-End Development",
    summary: "Interfaces and front-end implementation.",
    skills: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
      "React Router",
      "Component-Based Development",
    ],
  },
  {
    index: "02",
    title: "WordPress Development",
    summary: "Sites, shops, and landing pages in WordPress.",
    skills: [
      "WordPress",
      "Elementor Pro",
      "WooCommerce",
      "Custom Landing Pages",
      "Business Websites",
      "E-commerce Websites",
      "Theme Customization",
      "Basic ACF",
      "Custom CSS and Code",
    ],
  },
  {
    index: "03",
    title: "Creative & Digital Design",
    summary: "Composition, type, layout, and interaction.",
    skills: [
      "UI/UX Design Principles",
      "Visual Composition",
      "Design Systems",
      "Typography",
      "Responsive Layouts",
      "Interaction Design",
      "Motion-Inspired Experiences",
    ],
  },
];

export const projects = [
  {
    id: "nexora",
    index: "01",
    name: "Nexora",
    category: "E-Learning Platform",
    description:
      "A modern e-learning platform featuring course discovery, category filtering, search, sorting, course details, and responsive page layouts.",
    technologies: ["React", "Vite", "JavaScript", "React Router", "Tailwind CSS"],
    live: "https://nexora-digital-learning.netlify.app",
    liveLabel: "Live website",
    github: "https://github.com/amalalbonni/Nexora",
    practice: false,
  },
  {
    id: "alhallaj",
    index: "02",
    name: "Alhallaj Sweets",
    category: "E-Commerce / Brand Website",
    description:
      "An elegant Arabic RTL sweets storefront designed to present products and categories through a refined visual identity and responsive shopping experience.",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "React Router"],
    live: "https://alhallaj-sweets.netlify.app",
    liveLabel: "Live website",
    github: "https://github.com/amalalbonni/Alhallaj-Sweets",
    practice: false,
  },
  {
    id: "wordpress",
    index: "03",
    name: "WordPress Project",
    category: "WordPress / Business Website",
    description:
      "A corporate website for UniMed Techniques , an Oman-based company specializing in laser equipment. Built with WordPress, WooCommerce, and Elementor Pro, the website presents the company's products and services through a professional layout, with a focus on clear content structure, responsive design, and a seamless browsing experience."
         ,
    technologies: [""],
    live: "https://unimedtechniques.com/",
    liveLabel: "Live website",
    github: "",
    practice: true,
  },
];

export const steps = [
  {
    index: "01",
    title: "Discover",
    text: "Understand the purpose, audience, and requirements.",
  },
  {
    index: "02",
    title: "Define",
    text: "Establish the structure, visual direction, and user experience.",
  },
  {
    index: "03",
    title: "Design",
    text: "Create a consistent visual language and thoughtful layouts.",
  },
  {
    index: "04",
    title: "Develop",
    text: "Build responsive, functional experiences using suitable technologies.",
  },
  {
    index: "05",
    title: "Refine",
    text: "Test, improve, and polish the final experience.",
  },
];

export const contact = {
 lines: [
  "Let’s build something",
  "worth remembering."
],
  support:
    "I'm always interested in meaningful projects, creative collaborations, and opportunities to build something exceptional.",
};
