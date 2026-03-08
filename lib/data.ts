import { PortfolioData, CategoryConfig, BlogCategory } from "@/types";

export const CATEGORIES: Record<BlogCategory, CategoryConfig> = {
  Tech:        { color: "#63d3b4", bg: "rgba(99,211,180,0.10)",  tw: "text-emerald-400",   bgTw: "bg-emerald-400/10",  icon: "⟨/⟩" },
  Science:     { color: "#7eb8f7", bg: "rgba(126,184,247,0.10)", tw: "text-blue-400",      bgTw: "bg-blue-400/10",     icon: "⚛" },
  Engineering: { color: "#f5a623", bg: "rgba(245,166,35,0.10)",  tw: "text-amber-400",     bgTw: "bg-amber-400/10",    icon: "⚙" },
  Artistic:    { color: "#e86bb5", bg: "rgba(232,107,181,0.10)", tw: "text-pink-400",      bgTw: "bg-pink-400/10",     icon: "✦" },
  Philosophy:  { color: "#c4a7e7", bg: "rgba(196,167,231,0.10)", tw: "text-violet-300",    bgTw: "bg-violet-300/10",   icon: "∞" },
};

let _nid = 200;
export const uid = () => ++_nid;

export const INITIAL_DATA: PortfolioData = {
  hero: {
    name: "Abdi Tefera",
    title: "Software Engineer & Full-Stack Developer",
    location: "Addis Ababa, Ethiopia",
    email: "abditefera11@gmail.com",
    phone: "+251 940 050 709",
    linkedin: "https://linkedin.com/in/abdi-tefera",
    github: "https://github.com/abditefera",
    summary:
      "Detail-oriented Software Engineer with hands-on experience in full-stack development using MERN stack, Spring Boot, Next.js, and microservices. Skilled in building scalable, user-friendly applications with a strong foundation in UI/UX design. Passionate about solving complex technical problems, integrating modern software tools, and exploring AI, business systems, and design.",
  },
  skills: [
    { id: 1, category: "Languages",        items: "JavaScript, Java, Python" },
    { id: 2, category: "Frontend",         items: "React.js, Next.js, Tailwind CSS" },
    { id: 3, category: "Backend",          items: "Node.js, Express.js, Spring Boot" },
    { id: 4, category: "Databases",        items: "MySQL, PostgreSQL, MongoDB, Prisma ORM" },
    { id: 5, category: "Tools & Platforms",items: "Git, VSCode, Postman, REST APIs, Linux" },
    { id: 6, category: "Soft Skills",      items: "Problem Solving, Fast Learning, Communication, Team Collaboration" },
  ],
  experience: [
    { id: 1, role: "MERN Stack Developer",   company: "Wolkite University Incubation Center", companyUrl: "https://wu.edu.et",     period: "2022 – 2024",        desc: "Built and maintained a MERN stack school management system." },
    { id: 2, role: "Backend Developer Intern",company: "Information Network Security Agency", companyUrl: "https://insa.gov.et",   period: "Feb 2024 – Jun 2024", desc: "Developed backend services and integrated secure APIs for a SaaS microservice project using Spring Boot." },
    { id: 3, role: "ICPC Contestant",         company: "Ethiopian Collegiate Programming Contest", companyUrl: "https://icpc.global", period: "2023",            desc: "Solved complex algorithmic problems under time constraints, strengthening logic and problem-solving skills." },
  ],
  projects: [
    { id: 1, name: "SaaS School Management System",    tech: "Spring Boot, Next.js, MySQL", desc: "Full-stack development & UI/UX design for grades 9–12; scalable microservices architecture. Led a team of 2 developers.", githubUrl: "https://github.com/abditefera/school-management", liveUrl: "" },
    { id: 2, name: "SaaS Legal Case Management System",tech: "Next.js",                      desc: "Solo project — a full-featured legal case management platform built with Next.js.",                                         githubUrl: "https://github.com/abditefera/legal-cms",         liveUrl: "" },
    { id: 3, name: "Rejoice Engineering Website",      tech: "React.js",                     desc: "Corporate site for an engineering firm built with React.js, showcasing services and projects.",                             githubUrl: "",                                                liveUrl: "https://rejoice-engineering.vercel.app" },
  ],
  education: [
    { id: 1, degree: "B.Sc. in Software Engineering", school: "Wolkite University", schoolUrl: "https://wu.edu.et", period: "Sep 2020 – Jul 2025", detail: "CGPA: 3.67 / 4.0 | Exit result: 76% | Best Project of the Year Award" },
  ],
  certifications: [
    { id: 1, title: "Best Project of the Year",              org: "Wolkite University", year: "2025", credentialUrl: "https://wu.edu.et" },
    { id: 2, title: "ICPC Ethiopia Regional Contest",        org: "ICPC",               year: "2023", credentialUrl: "https://icpc.global" },
    { id: 3, title: "Front End Development Libraries",       org: "FreeCodeCamp",       year: "",     credentialUrl: "https://freecodecamp.org" },
    { id: 4, title: "Huawei Certified ICT Associate (HCIA-Datacom)", org: "Huawei",    year: "",     credentialUrl: "https://e.huawei.com/en/talent" },
    { id: 5, title: "Oracle Certified Professional: Database",org: "Oracle",            year: "",     credentialUrl: "https://education.oracle.com" },
    { id: 6, title: "1st Place – Hult Prize Ethiopia OnCampus", org: "Hult Prize",     year: "2025", credentialUrl: "https://hultprize.org" },
    { id: 7, title: "Fundamental Data Science",              org: "EthioCoders",        year: "",     credentialUrl: "" },
  ],
  posts: [
    {
      id: 1, category: "Tech",
      title: "Microservices vs Monolith: What I Learned Building a SaaS Platform",
      excerpt: "After leading the architecture of a school management SaaS using Spring Boot microservices, I uncovered truths about distributed systems that textbooks never mention.",
      date: "Mar 2025", readTime: "6 min",
      tags: ["Architecture", "Spring Boot", "Distributed Systems"],
      body: `When I started building the SaaS School Management System at Wolkite University, I assumed microservices were always the right answer for scalability. I was wrong — and right at the same time.

The first challenge was data consistency. With services for students, grades, attendance, and billing all running independently, a simple "enroll student" operation required coordinating across three services. We solved this with saga patterns and compensating transactions.

The second insight was operational overhead. Monitoring, tracing, and debugging a distributed system requires infrastructure that a monolith simply doesn't demand.

But here's the payoff: when grade-reporting season hit and traffic spiked 10x, we scaled only that service. The billing service hummed along untouched. That selective elasticity is irreplaceable.

My takeaway: microservices are an organizational pattern as much as a technical one. Build them when your team and problem domain can absorb the complexity.`,
    },
    {
      id: 2, category: "Philosophy",
      title: "The Ethics of Code: Who Is Responsible When Software Fails?",
      excerpt: "Software now governs hospital records, legal judgments, and financial fates. Yet accountability remains diffuse. A meditation on moral responsibility in the age of systems.",
      date: "Feb 2025", readTime: "8 min",
      tags: ["Ethics", "Responsibility", "Engineering Society"],
      body: `In 2024 I built a Legal Case Management System — software that would track the legal fates of real people. For the first time, I felt the weight of a question philosophers have long wrestled with: what does it mean for a human to be responsible for a machine's decision?

Hannah Arendt wrote about the "banality of evil" — harm caused not by monsters but by functionaries who never asked moral questions. I wonder if we software engineers are today's bureaucrats, building systems whose downstream effects we rarely trace.

Consider: a bug in a case-management system could delay a hearing. A delay could mean weeks more in pre-trial detention for someone who is innocent.

Code is not neutral. It encodes assumptions, power structures, and values. The least we can do is know whose values we're embedding.`,
    },
    {
      id: 3, category: "Science",
      title: "Emergent Complexity: How Simple Rules Build Intelligent Systems",
      excerpt: "From Conway's Game of Life to neural networks — a deep dive into emergence, the phenomenon where local interactions produce global intelligence.",
      date: "Jan 2025", readTime: "7 min",
      tags: ["Complexity Theory", "AI", "Systems Thinking"],
      body: `Four rules. That's all Conway's Game of Life needs to produce gliders, oscillators, and patterns that look disturbingly alive. No central controller. No blueprint. Just local interactions cascading into global complexity.

This is emergence — and it's the most mind-bending concept I've encountered in computer science.

Neurons don't think. They fire. Yet billions of them, wired together, produce consciousness — or at least something behaviorally indistinguishable from it. The whole is genuinely more than the sum of its parts.

What this teaches me as an engineer: design for local coherence and trust that global order will self-organize — if your incentive structures are correct.`,
    },
    {
      id: 4, category: "Engineering",
      title: "Designing for the 90%: Accessibility as an Engineering Discipline",
      excerpt: "Most engineers design for themselves. But most users aren't engineers. A practical manifesto for inclusive, human-centered software design.",
      date: "Dec 2024", readTime: "5 min",
      tags: ["UX", "Accessibility", "Human-Centered Design"],
      body: `When I first learned about WCAG accessibility guidelines, I treated them as a checklist. Then I watched a screenreader user navigate a form I had built, and everything changed.

The button that read "Submit" made no sense without visual context. The color-coded error states were invisible to them. I had built a system optimized for one kind of user: me.

Accessibility is not about edge cases. It's about the reality that human cognition and perception exist on a spectrum.

Practically: semantic HTML is free. Focus management costs one line. Color contrast takes thirty seconds. Design for the 90%. The other 10% will thank you too.`,
    },
    {
      id: 5, category: "Artistic",
      title: "Typography as Architecture: When Type Becomes Space",
      excerpt: "Letters are not just vessels for meaning — they are structures that occupy space, create rhythm, and communicate before a single word is read.",
      date: "Nov 2024", readTime: "4 min",
      tags: ["Design", "Typography", "Visual Language"],
      body: `I came to typography through UI design, but I stayed for reasons closer to poetry than engineering. There is something profound about the fact that meaning lives simultaneously in what a word says and in how it looks saying it.

In web development, I think about typography as the invisible architecture of reading. Tracking controls breathing. Leading governs the rhythm at which meaning arrives.

When I design interfaces, I start with type before color. Color is decoration. Typography is structure.

Code can be like this too. Indentation, naming, spacing — these are the typography of source code. A well-formatted file is beautiful before it is functional.`,
    },
    {
      id: 6, category: "Tech",
      title: "Why I Still Reach for Plain SQL Before Any ORM",
      excerpt: "ORMs are productivity tools, not truth. A pragmatic case for knowing what happens below the abstraction — and when to step around it.",
      date: "Oct 2024", readTime: "5 min",
      tags: ["SQL", "Databases", "Backend"],
      body: `I've used Prisma, Hibernate, Sequelize, and TypeORM. They are excellent tools. They are also lies — beautiful, productive lies about what is actually happening to your data.

The lie becomes expensive when you're debugging a query that takes 8 seconds on production but 40ms in development. You crack open the ORM's generated SQL and find seventeen JOINs where three would suffice.

I'm not anti-ORM. I use Prisma daily. But my rule is: understand the SQL your ORM generates. Know how indexes work.

The engineer who understands all the layers is the one who can debug any of them.`,
    },
  ],
};
