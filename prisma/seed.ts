// prisma/seed.ts
// Run: npx ts-node prisma/seed.ts  OR  npx prisma db seed

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ── Hero ───────────────────────────────────────────────
  await prisma.hero.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name:     "Abdi Tefera",
      title:    "Software Engineer & Full-Stack Developer",
      location: "Addis Ababa, Ethiopia",
      email:    "abditefera11@gmail.com",
      phone:    "+251 940 050 709",
      linkedin: "https://linkedin.com/in/abdi-tefera",
      github:   "https://github.com/abditefera",
      summary:
        "Detail-oriented Software Engineer with hands-on experience in full-stack development using MERN stack, Spring Boot, Next.js, and microservices. Skilled in building scalable, user-friendly applications with a strong foundation in UI/UX design. Passionate about solving complex technical problems, integrating modern software tools, and exploring AI, business systems, and design.",
    },
  });

  // ── Skills ─────────────────────────────────────────────
  await prisma.skill.deleteMany();
  await prisma.skill.createMany({
    data: [
      { category: "Languages",         items: "JavaScript, Java, Python",                               order: 1 },
      { category: "Frontend",          items: "React.js, Next.js, Tailwind CSS",                        order: 2 },
      { category: "Backend",           items: "Node.js, Express.js, Spring Boot",                       order: 3 },
      { category: "Databases",         items: "MySQL, PostgreSQL, MongoDB, Prisma ORM",                 order: 4 },
      { category: "Tools & Platforms", items: "Git, VSCode, Postman, REST APIs, Linux",                 order: 5 },
      { category: "Soft Skills",       items: "Problem Solving, Fast Learning, Communication, Teamwork",order: 6 },
    ],
  });

  // ── Experience ─────────────────────────────────────────
  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: [
      {
        role:       "MERN Stack Developer",
        company:    "Wolkite University Incubation Center",
        companyUrl: "https://wu.edu.et",
        period:     "2022 – 2024",
        desc:       "Built and maintained a MERN stack school management system.",
        order:      1,
      },
      {
        role:       "Backend Developer Intern",
        company:    "Information Network Security Agency",
        companyUrl: "https://insa.gov.et",
        period:     "Feb 2024 – Jun 2024",
        desc:       "Developed backend services and integrated secure APIs for a SaaS microservice project using Spring Boot.",
        order:      2,
      },
      {
        role:       "ICPC Contestant",
        company:    "Ethiopian Collegiate Programming Contest",
        companyUrl: "https://icpc.global",
        period:     "2023",
        desc:       "Solved complex algorithmic problems under time constraints, strengthening logic and problem-solving skills.",
        order:      3,
      },
    ],
  });

  // ── Projects ───────────────────────────────────────────
  await prisma.project.deleteMany();
  await prisma.project.createMany({
    data: [
      {
        name:      "SaaS School Management System",
        tech:      "Spring Boot, Next.js, MySQL",
        desc:      "Full-stack development & UI/UX design for grades 9–12; scalable microservices architecture. Led a team of 2 developers.",
        githubUrl: "https://github.com/abditefera/school-management",
        liveUrl:   "",
        order:     1,
      },
      {
        name:      "SaaS Legal Case Management System",
        tech:      "Next.js",
        desc:      "Solo project — a full-featured legal case management platform built with Next.js.",
        githubUrl: "https://github.com/abditefera/legal-cms",
        liveUrl:   "",
        order:     2,
      },
      {
        name:      "Rejoice Engineering Website",
        tech:      "React.js",
        desc:      "Corporate site for an engineering firm built with React.js, showcasing services and projects.",
        githubUrl: "",
        liveUrl:   "https://rejoice-engineering.vercel.app",
        order:     3,
      },
    ],
  });

  // ── Education ──────────────────────────────────────────
  await prisma.education.deleteMany();
  await prisma.education.create({
    data: {
      degree:    "B.Sc. in Software Engineering",
      school:    "Wolkite University",
      schoolUrl: "https://wu.edu.et",
      period:    "Sep 2020 – Jul 2025",
      detail:    "CGPA: 3.67 / 4.0 | Exit result: 76% | Best Project of the Year Award",
      order:     1,
    },
  });

  // ── Certifications ─────────────────────────────────────
  await prisma.certification.deleteMany();
  await prisma.certification.createMany({
    data: [
      { title: "Best Project of the Year",              org: "Wolkite University", year: "2025", credentialUrl: "https://wu.edu.et",                    order: 1 },
      { title: "ICPC Ethiopia Regional Contest",        org: "ICPC",               year: "2023", credentialUrl: "https://icpc.global",                  order: 2 },
      { title: "Front End Development Libraries",       org: "FreeCodeCamp",       year: "",     credentialUrl: "https://freecodecamp.org",             order: 3 },
      { title: "Huawei Certified ICT Associate (HCIA-Datacom)", org: "Huawei",    year: "",     credentialUrl: "https://e.huawei.com/en/talent",       order: 4 },
      { title: "Oracle Certified Professional: Database", org: "Oracle",           year: "",     credentialUrl: "https://education.oracle.com",         order: 5 },
      { title: "1st Place – Hult Prize Ethiopia OnCampus", org: "Hult Prize",     year: "2025", credentialUrl: "https://hultprize.org",                order: 6 },
      { title: "Fundamental Data Science",              org: "EthioCoders",        year: "",     credentialUrl: "",                                     order: 7 },
    ],
  });

  // ── Blog Posts ─────────────────────────────────────────
  await prisma.post.deleteMany();
  await prisma.post.createMany({
    data: [
      {
        category: "Tech",
        title:    "Microservices vs Monolith: What I Learned Building a SaaS Platform",
        excerpt:  "After leading the architecture of a school management SaaS using Spring Boot microservices, I uncovered truths about distributed systems that textbooks never mention.",
        date:     "Mar 2025",
        readTime: "6 min",
        tags:     JSON.stringify(["Architecture", "Spring Boot", "Distributed Systems"]),
        body:     `When I started building the SaaS School Management System at Wolkite University, I assumed microservices were always the right answer for scalability. I was wrong — and right at the same time.

The first challenge was data consistency. With services for students, grades, attendance, and billing all running independently, a simple "enroll student" operation required coordinating across three services. We solved this with saga patterns and compensating transactions.

The second insight was operational overhead. Monitoring, tracing, and debugging a distributed system requires infrastructure that a monolith simply doesn't demand.

But here's the payoff: when grade-reporting season hit and traffic spiked 10x, we scaled only that service. The billing service hummed along untouched.

My takeaway: microservices are an organizational pattern as much as a technical one. Build them when your team and problem domain can absorb the complexity.`,
      },
      {
        category: "Philosophy",
        title:    "The Ethics of Code: Who Is Responsible When Software Fails?",
        excerpt:  "Software now governs hospital records, legal judgments, and financial fates. Yet accountability remains diffuse. A meditation on moral responsibility in the age of systems.",
        date:     "Feb 2025",
        readTime: "8 min",
        tags:     JSON.stringify(["Ethics", "Responsibility", "Engineering Society"]),
        body:     `In 2024 I built a Legal Case Management System — software that would track the legal fates of real people. For the first time, I felt the weight of a question philosophers have long wrestled with.

Code is not neutral. It encodes assumptions, power structures, and values. The least we can do is know whose values we're embedding.

Responsible engineering requires what I'd call moral imagination — the deliberate practice of asking "who is affected, and how?" before we ship.`,
      },
      {
        category: "Science",
        title:    "Emergent Complexity: How Simple Rules Build Intelligent Systems",
        excerpt:  "From Conway's Game of Life to neural networks — a deep dive into emergence, the phenomenon where local interactions produce global intelligence.",
        date:     "Jan 2025",
        readTime: "7 min",
        tags:     JSON.stringify(["Complexity Theory", "AI", "Systems Thinking"]),
        body:     `Four rules. That's all Conway's Game of Life needs to produce gliders, oscillators, and patterns that look disturbingly alive.

This is emergence — and it's the most mind-bending concept I've encountered in computer science.

What this teaches me as an engineer: design for local coherence and trust that global order will self-organize — if your incentive structures are correct.`,
      },
      {
        category: "Engineering",
        title:    "Designing for the 90%: Accessibility as an Engineering Discipline",
        excerpt:  "Most engineers design for themselves. But most users aren't engineers. A practical manifesto for inclusive, human-centered software design.",
        date:     "Dec 2024",
        readTime: "5 min",
        tags:     JSON.stringify(["UX", "Accessibility", "Human-Centered Design"]),
        body:     `When I first learned about WCAG accessibility guidelines, I treated them as a checklist. Then I watched a screenreader user navigate a form I had built, and everything changed.

Accessibility is not about edge cases. It's about the reality that human cognition and perception exist on a spectrum.

Design for the 90%. The other 10% will thank you too.`,
      },
      {
        category: "Artistic",
        title:    "Typography as Architecture: When Type Becomes Space",
        excerpt:  "Letters are not just vessels for meaning — they are structures that occupy space, create rhythm, and communicate before a single word is read.",
        date:     "Nov 2024",
        readTime: "4 min",
        tags:     JSON.stringify(["Design", "Typography", "Visual Language"]),
        body:     `I came to typography through UI design, but I stayed for reasons closer to poetry than engineering.

In web development, I think about typography as the invisible architecture of reading. Tracking controls breathing. Leading governs the rhythm at which meaning arrives.

Code can be like this too. Indentation, naming, spacing — these are the typography of source code. A well-formatted file is beautiful before it is functional.`,
      },
      {
        category: "Tech",
        title:    "Why I Still Reach for Plain SQL Before Any ORM",
        excerpt:  "ORMs are productivity tools, not truth. A pragmatic case for knowing what happens below the abstraction — and when to step around it.",
        date:     "Oct 2024",
        readTime: "5 min",
        tags:     JSON.stringify(["SQL", "Databases", "Backend"]),
        body:     `I've used Prisma, Hibernate, Sequelize, and TypeORM. They are excellent tools. They are also lies — beautiful, productive lies about what is actually happening to your data.

The lie becomes expensive when you're debugging a query that takes 8 seconds on production but 40ms in development.

The engineer who understands all the layers is the one who can debug any of them.`,
      },
    ],
  });

  console.log("✅ Seed complete!");
}

main()
  .catch((e) => { console.error("❌ Seed error:", e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
