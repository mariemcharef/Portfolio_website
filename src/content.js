const b = (lead, text) => ({ lead, text }); 

export default {
  hero: {
    badge: "Full-Stack & AI Engineer",
    first: "Mariem",
    last: "Charef",
    tagline: "I build software that makes the world run better.",
    sub: "ENICarthage, Class of 2026. Today, my work runs at Scalex Innovation",
    cta: { label: "Get in touch", href: "#contact" },
    link: { label: "LinkedIn", href: "https://www.linkedin.com/in/mariem-charef-61360029b/" },
    resume: { label: "Resume", href: "./resume.pdf" },
    photo: "./hero.png",
  },

  intro: { label: "The path" },

  bac: {
    kicker: "Where it started",
    title: "Baccalaureate in Mathematics, *with\nhighest honours.*",
    seal: { ring: "HIGHEST HONORS · MATHEMATICS · HIGHEST HONORS · ", small: "BAC", big: "2021" },
  },

  prepa: {
    logo: "./ipein.png",
    dates: "2021 – 2023",
    caption: "Preparatory Institute for Engineering Studies\n Mathematics & Physics",
    title: "Two years of learning how to *think.*",
    formulas: ["∇·E = ρ/ε₀", "∫ eˣ dx = eˣ + C", "det(A − λI) = 0", "Σ 1/n² = π²/6", "F = m·a", "e^{iπ} + 1 = 0"],
    bullets: [
      b("Rigor.", "Maths, physics and computer science at a pace that taught me to structure a problem before solving it."),
      b("Resilience.", "Long weeks, weekly exams and national competitive entrance exams."),
    ],
    stat: { value: "450", of: "/ 1402", text: "Rank in the national engineering school entrance competition." },
  },

  school: {
    logo: "./enicar.png",
    dates: "2023 – 2026",
    caption: "National School of Engineers of Carthage",
    title: "The Computer Science fundamentals",
    bullets: [
      b("Software engineering.", "Algorithms, databases, distributed systems and clean architecture."),
      b("Applied AI.", "Machine learning, NLP and LLM-powered products from prototype to deployment."),
      b("Community.", "Student clubs, competitions and a network of people I still build with."),
    ],
    people: ["Mohamed", "Rochdi", "Sabrine", "Olfa", "Rami"],
    graphCaption: "Every dot is a person who made these three years better.",
    grad: { title: "Graduating in 2026", text: "Engineering degree in Computer Science with Highest Honors." },
    seal: { ring: "Highest Honors · ENGINEER · CLASS OF 2026 · ", small: "CLASS OF", big: "2026" },
  },
  club: {
    logo: "./cpc.png",
    dates: "2024 – 2025",
    caption: "Competitive Programming Club",
    title: "The art of problem solving",
    bullets: [
      b("Weekly sessions.", "Learn algorithms and data structures through problem solving."),
      b("Internal Contests.", "We held monthly contests to practice and prepare for national competitions."),
      b("Community.", "I met people who love problem solving as much as I do, and we still build together."),
    ],
  },

  interns: {
    kicker: "Internships",
    title: "Three internships. *Three very different problems.*",
    items: [
      {
        logo: "./codingBettounsi.png", year: "2025", meta: "Jul – Aug 2025 · Internship",
        title: "My first experience as Full-Stack Developer.",
        key: 1,
        bullets: [    
          b("Built", "enhanced core features for a fitness web and mobile application, significantly improving overall user experience."),
          b("Learned", "git workflows, code review and writing code others can read through pull requests."),
          b("Build", "designed and implemented end-to-end contract management workflows across frontend and backend with dynamic, contract-driven authorization."),
          b("Learned", "how to debug , follow a complex codebase and understand the architecture of a large application."),
          b("Ensured", "safe database migrations and rigorous regression control while evolving authentication and authorization logic."),
          b("Result:", "new features integrated to the app"),
        ],
        note: "Stack: FasApi(Python), Angular, PostgreSQL, Docker, Git/Github", media: "./coachy.png", links: [{'label': 'FitApp', 'href': 'https://fitapp-139c4.web.app/login'}],
      },
      {
        logo: "./codingBettounsi.png", year: "2025", meta: "Oct – Jun 2026 · Internship",
        title: "Automate Testing for a complex accounting software ",
        key: 2,
        bullets: [
          b("Debug ", "complex accounting software and identify areas for improvement in testing processes."),
          b("Built", "a suite of automated tests to cover critical functionalities and edge cases."),
          b("Caught", "bugs in the accounting software that were previously missed."),
          b("Result:", "Improved software quality and reduced manual testing efforts."),
        ],
        note: "Stack: FastApi(Python), Pytest, Angular", media: "./ficha.png",
      },
      {
        logo: "./scalex.png", year: "2026", meta: "Feb – Jul 2026 · Final-year project",
        title: "Hailthcare platform ",
        key: 3,
        bullets: [
          b("Built", "web and mobile applications for healthcare staff to manage workflows and access information."),
          b("Built", "a backend system to handle data storage, processing, and integration with external services."),
          b("Integrated", "an LLM-powered assistant to provide intelligent responses and automate tasks."),
          b("Built", "a notification system to keep users informed about important events and updates."),
          b("built", "a reporting system to generate insights and analytics for healthcare staff."),
          b("automated", "ci/cd pipelines to streamline development and deployment processes."),
          b("Deployed", "the platform to production, ensuring scalability, security, and reliability."),
          b("Monitored", "the platform's performance and user feedback to identify areas for improvement."),
        ],
        note: "Stack: React + TypeScript, Flutter, Dart, Python, Django Rest Framework, Docker, DigitalOcean.", media: "neuromind.png", links:[{'label': 'NeuroMind', 'href': 'https://neuromind.scalexi.ai/home'}, {'label': 'Google Play', 'href': 'https://play.google.com/store/apps/details?id=ai.scalex.neuromind&hl=fr'}],
      },
    ],
  },

  job: {
    plants: [
      { lat: 36.8, lng: 10.2 }, 
      { lat: 48.9, lng: 2.3 }, 
      { lat: 52.5, lng: 13.4 },  
      { lat: 31.2, lng: 121.5 },  
      { lat: 19.4, lng: -99.1 },  
      { lat: 18.5, lng: 73.8 },   
    ],
    logo: "./scalex.png",
    logoH: 66,
    dates: "August 2026 → today",
    caption: "Full-Stack & AI Engineer",
    moment: "The Project I'm working on.",
    statement: "Software in production,\nused across\n*ScalexI*\nworldwide.",
 
  },
  platform: {
    kicker: "NeuroMind platform",
    status: "Live in production",
    video: "/media/NeuroMind_demo.mp4",
    caption: "The platform in under a minute. I made this product film too.",
    title: "How I work:\n*understand, build,\nship, watch.*",
    steps: [
      { title: "Understand", text: "I understand the problem and the needs of the users." },
      { title: "Build with AI", text: "I used AI to build and ship the solution fast." },
      { title: "Deploy", text: "Deployed efficiently into production, now used across ScalexI." },
      {
        title: "Watch & fix",
        text: "I keep watching how people use it. When something breaks, I usually see it in the logs and fix it before anyone reports it.",
        log: ["Unusual error on an approval step", "Fix shipped", "Nobody had to report it"],
      },
    ],
    chips: ["5 User Roles", "Collaboration with Medical Teams", "LLM-powered Assistant", "Notifications & Reporting", "Analytics", "CI/CD Pipelines"],
    tech: ["Python", "Django", "Redis", "Celery", "React+TypeScript," ,"Flutter", "Docker", "DigitalOcean"],
    dev: { status: "Active in Production", title: "Continuous Improvement", text: "Staying up-to-date with the latest technologies and best practices." }
  },
  extra: {
    kicker: "Side projects",
    title: "Things I build *for fun.*",
    items: [
      { media: "./puzzle.png", title: "Game of Puzzles ", text: "While learning Design Patterns", href: "https://github.com/mariemcharef/PuzzleGame" },
      { media: "./words_game.png", title: "Words Game", text: "While learning React", href: "https://sprightly-gnome-e83356.netlify.app/" },

    ],
  },
   toolbox: {
    kicker: "Toolbox",
    title: "What I build *with.*",
    groups: [
      { name: "AI", accent: true, items: ["Context Engineering", "Agent orchestration", "RAG", "Tool calling", "LLMs", "Semantic search"] },
      { name: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++"] },
      { name: "Front end", items: ["React", "Next.js", "Angular", "Flutter"] },
      { name: "Back end", items: ["FastAPI", "Django", "Node.js", "Express", "Spring Boot", "NestJS"] },
      { name: "Data", items: ["PostgreSQL", "SQLAlchemy", "Alembic", "MongoDB", "Redis"] },
      { name: "Ops", items: ["Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Linux"] },
    ],
  },
  certifications: {
    kicker: "Certifications",
    title: "What I learned *formally.*",
    items: [
      { media: "./AI Engineer Path.png", key: 1},
      { media: "./cs50sql.png", key: 2},
      { media: "./cs50ai.png", key: 3},
      { media: "./ad_react.png", key: 4},
      { media: "./backend_path.png", key: 5},
      { media: "./ad_javascript.png", key: 6},
      { media: "./aws.png", key: 7},
    ],
  },
  contact: {
    kicker: "Next chapter",
    title: "Got a problem worth solving? *Let's talk.*",
    text: "I'm open to full-stack and AI engineering roles. I reply within a day.",
    email: "mariemcharef42@gmail.com",
    phone: "(+216) 92611758",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mariem-charef-61360029b/" },
      { label: "GitHub", href: "https://github.com/mariemcharef" },
      { label: "Codeforces" , href: "https://codeforces.com/profile/mariemcharef42"}
    ],
    languages: [
      { name: "Arabic", level: "native" },
      { name: "English", level: "advanced" },
      { name: "French", level: "upper-intermediate" },
    ],
    copyright: "© 2026 Mariem Charef",
    place: "Tunis, Tunisia",
  },
};
