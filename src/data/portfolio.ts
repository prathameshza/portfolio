export type Tool = {
  name: string;
  icon?: string;
  glyph?: "code" | "api" | "database" | "layers" | "refresh" | "brain" | "spark" | "chat";
};

export type SkillGroup = {
  title: string;
  note: string;
  tools: Tool[];
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: "frontend" | "ai";
  blurb: string;
  tech: string[];
  link?: { href: string; label: string };
  diagram: "pipeline" | "fanout" | "stages";
  diagramTitle: string;
};

export const person = {
  name: "Prathamesh Zade",
  firstName: "Prathamesh",
  role: "Software developer",
  employer: "Zedlabs",
  jobTitle: "Software Developer",
  location: "Pune, Maharashtra",
  startYear: "2024",
  email: "prathameshzade8@gmail.com",
  phone: "+91 80875 44858",
  phoneHref: "tel:+918087544858",
  linkedin: { label: "linkedin.com/in/prathameshz", href: "https://www.linkedin.com/in/prathameshz" },
  github: { label: "github.com/prathameshza", href: "https://github.com/prathameshza" },
  degree: "BE, AI & data science",
  cgpa: "8.47",
  zedlabs: "https://zedlabs.vercel.app/",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Products", href: "#zedlabs" },
  { label: "Projects", href: "#projects", menu: true },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const profileRows = [
  {
    icon: "briefcase",
    title: "Software Developer",
    sub: "Zedlabs, Pune",
    href: "#experience",
  },
  {
    icon: "package",
    title: "Seven products",
    sub: "Notebook, WebCodeBox, Shaderboy and more",
    href: "#zedlabs",
  },
  {
    icon: "wrench",
    title: "The toolbox",
    sub: "React, Node, Azure, PyTorch",
    href: "#skills",
  },
  {
    icon: "badge",
    title: "Four certifications",
    sub: "Microsoft Azure and AWS Academy",
    href: "#credentials",
  },
  {
    icon: "cap",
    title: "BE, AI & data science",
    sub: "Ajeenkya D Y Patil School of Engineering, 8.47 CGPA",
    href: "#credentials",
  },
  {
    icon: "code",
    title: "Open source",
    sub: "github.com/prathameshza",
    href: person.github.href,
  },
];

export const projects: Project[] = [
  {
    slug: "agri-360",
    title: "Agri 360",
    year: "2025",
    category: "frontend",
    blurb:
      "A back-office platform for farm operations. I built Growing-module stories in React, wired them to Spring Boot APIs, and kept the pipeline running.",
    tech: ["React.js", "Node.js", "Azure DevOps", "Material UI", "REST API", "Git"],
    diagram: "pipeline",
    diagramTitle: "How the Growing module ships",
  },
  {
    slug: "chatai",
    title: "ChatAI",
    year: "2023",
    category: "ai",
    blurb:
      "A chat interface over Gemini's chat and vision models, with image generation and PDF summaries. Built by a team of four.",
    tech: ["Python", "Gemini", "Streamlit", "GenAI"],
    diagram: "fanout",
    diagramTitle: "One prompt, four answers",
  },
  {
    slug: "hindi-ocr",
    title: "Hindi OCR",
    year: "2023",
    category: "ai",
    blurb:
      "A Hindi OCR model fine-tuned from TrOCR on a hand-built dataset, at about 99% training accuracy. DeiT encoder, BERT decoder.",
    tech: ["Python", "PyTorch", "TrOCR", "Deep learning"],
    link: { href: "https://www.kaggle.com/code/prathmeshzade/trocr-hi", label: "View the notebook" },
    diagram: "stages",
    diagramTitle: "Image to Hindi text",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end",
    note: "The part people touch.",
    tools: [
      { name: "React.js", icon: "/icons/react.svg" },
      { name: "Next.js", icon: "/icons/nextjs.svg" },
      { name: "HTML, CSS", icon: "/icons/html-5.svg" },
      { name: "JavaScript", icon: "/icons/javascript.svg" },
      { name: "Material UI", icon: "/icons/material-ui.svg" },
      { name: "SOLID principles", glyph: "layers" },
    ],
  },
  {
    title: "Back-end and DevOps",
    note: "The part that has to hold.",
    tools: [
      { name: "Node.js", icon: "/icons/nodejs.svg" },
      { name: "REST APIs", glyph: "api" },
      { name: "SQL / SSMS", glyph: "database" },
      { name: "Git", icon: "/icons/git.svg" },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "Postman", icon: "/icons/postman.svg" },
    ],
  },
  {
    title: "Cloud",
    note: "Where it runs.",
    tools: [
      { name: "Azure", icon: "/icons/azure.svg" },
      { name: "AWS", icon: "/icons/aws.svg" },
      { name: "CI/CD", glyph: "refresh" },
    ],
  },
  {
    title: "AI and machine learning",
    note: "What I studied, and still build.",
    tools: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "PyTorch", icon: "/icons/pytorch.svg" },
      { name: "TensorFlow", icon: "/icons/tensorflow.svg" },
      { name: "Keras", icon: "/icons/keras.svg" },
      { name: "Flask", icon: "/icons/flask.svg" },
    ],
  },
];

export const certifications = [
  {
    title: "Azure Administrator Associate",
    code: "AZ-104",
    issuer: "Microsoft",
    icon: "/icons/azure.svg",
  },
  {
    title: "Azure Fundamentals",
    code: "AZ-900",
    issuer: "Microsoft",
    icon: "/icons/azure.svg",
  },
  {
    title: "Cloud Foundations",
    code: "Graduate",
    issuer: "AWS Academy",
    icon: "/icons/aws.svg",
  },
  {
    title: "Machine Learning Foundations",
    code: "Graduate",
    issuer: "AWS Academy",
    icon: "/icons/aws.svg",
  },
];

export const education = [
  {
    title: "BE, Artificial Intelligence and Data Science",
    school: "Ajeenkya D Y Patil School of Engineering",
    place: "Pune, Maharashtra",
    period: "2020 – 2024",
    score: "CGPA 8.47 / 10",
  },
  {
    title: "12th, science",
    school: "Namo Rims Jr College",
    place: "Pune, Maharashtra",
    period: "2020",
    score: "63.00% · MSBSHSE",
  },
  {
    title: "10th",
    school: "Army Public School, Khadakwasla",
    place: "Pune, Maharashtra",
    period: "2018",
    score: "78.00% · CBSE",
  },
];

export type ZedProduct = {
  slug: string;
  name: string;
  category: string;
  blurb: string;
  href: string;
  glyph: "notes" | "code" | "shader" | "controller" | "retro" | "ai" | "pc";
};

export const zedlabsProducts: ZedProduct[] = [
  {
    slug: "notebook",
    name: "Notebook",
    category: "Productivity",
    blurb: "Markdown notes with local-first storage: fast writing, offline access, simple organisation.",
    href: "https://zedlabs.vercel.app/notebook",
    glyph: "notes",
  },
  {
    slug: "webcodebox",
    name: "WebCodeBox",
    category: "Developer tool",
    blurb: "Write and test HTML, CSS and JavaScript on the device, in an offline sandbox.",
    href: "https://zedlabs.vercel.app/webcodebox",
    glyph: "code",
  },
  {
    slug: "shaderboy",
    name: "Shaderboy",
    category: "Graphics",
    blurb: "Create and preview GLSL shaders and interactive visual effects on phone or browser.",
    href: "https://zedlabs.vercel.app/shaderboy",
    glyph: "shader",
  },
  {
    slug: "pocketcontroller",
    name: "PocketController",
    category: "Utility",
    blurb: "Turns a phone into a low-latency PC controller, gamepad or presentation remote.",
    href: "https://zedlabs.vercel.app/pocketcontroller",
    glyph: "controller",
  },
  {
    slug: "retromobile",
    name: "RetroMobile",
    category: "Emulation",
    blurb: "Runs classic J2ME (JAR / JAD) games and apps on Android with custom on-screen controls.",
    href: "https://zedlabs.vercel.app/retromobile",
    glyph: "retro",
  },
  {
    slug: "pevyai",
    name: "PevyAI",
    category: "AI studio",
    blurb: "An on-device AI workspace for chat, image creation and audio tools in one app.",
    href: "https://zedlabs.vercel.app/pevyai",
    glyph: "ai",
  },
  {
    slug: "yourpc",
    name: "YourPC",
    category: "Virtualisation",
    blurb: "Debian terminal and VNC workspaces running locally inside Android.",
    href: "https://zedlabs.vercel.app/yourpc",
    glyph: "pc",
  },
];

export const searchChips = ["React", "Node", "Azure", "GenAI", "OCR", "Python"];
