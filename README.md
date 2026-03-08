# Abdi Tefera — Portfolio

A full-stack portfolio website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, and **SQLite**.

---

## 🗂 Project Structure

```
portfolio/
│
├── prisma/
│   ├── schema.prisma        ← Database schema (SQLite)
│   └── seed.ts              ← Seed script with all initial data
│
├── app/
│   ├── layout.tsx           ← Root layout (fonts, PortfolioProvider)
│   ├── globals.css          ← Tailwind + custom CSS
│   ├── page.tsx             ← Portfolio home page
│   │
│   ├── blog/
│   │   ├── page.tsx         ← Blog listing (filter + search)
│   │   └── [id]/page.tsx    ← Post reader
│   │
│   ├── cms/
│   │   └── page.tsx         ← Admin CMS panel
│   │
│   └── api/                 ← REST API (Next.js Route Handlers)
│       ├── hero/
│       │   └── route.ts     ← GET, PUT  /api/hero
│       ├── skills/
│       │   ├── route.ts     ← GET, POST /api/skills
│       │   └── [id]/route.ts← GET, PUT, DELETE /api/skills/:id
│       ├── experience/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── projects/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── education/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── certifications/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       └── posts/
│           ├── route.ts     ← GET (with ?category= filter), POST
│           └── [id]/route.ts← GET, PUT, DELETE /api/posts/:id
│
├── components/
│   ├── ui/index.tsx         ← GlassCard, Btn, Modal, Icons, Tags…
│   ├── sections/            ← Navbar, Hero, Skills, Experience…
│   ├── blog/                ← BlogList, PostReader
│   └── cms/CMSEditors.tsx   ← Field, ListEditor, HeroEditor
│
├── lib/
│   ├── prisma.ts            ← Prisma client singleton
│   ├── context.tsx          ← React Context (fetches from API)
│   ├── api.ts               ← API helpers (ok, err, parseTags…)
│   └── data.ts              ← Static fallback data + CATEGORIES
│
├── types/index.ts           ← TypeScript interfaces
├── .env                     ← DATABASE_URL=file:./portfolio.db
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up the database
```bash
# Push schema to SQLite (creates portfolio.db)
npm run db:push

# Seed with Abdi's data
npm run db:seed
```

### 3. Start the dev server
```bash
npm run dev
```

### 4. Open in browser
```
http://localhost:3000        ← Portfolio
http://localhost:3000/blog   ← Blog
http://localhost:3000/cms    ← Admin CMS
```

---

## 🔌 REST API Reference

All endpoints return `{ success: true, data: ... }` or `{ success: false, error: "..." }`.

| Method   | Endpoint                    | Description               |
|----------|-----------------------------|---------------------------|
| `GET`    | `/api/hero`                 | Get hero/about info       |
| `PUT`    | `/api/hero`                 | Update hero               |
| `GET`    | `/api/skills`               | List all skills           |
| `POST`   | `/api/skills`               | Create skill              |
| `GET`    | `/api/skills/:id`           | Get one skill             |
| `PUT`    | `/api/skills/:id`           | Update skill              |
| `DELETE` | `/api/skills/:id`           | Delete skill              |
| `GET`    | `/api/experience`           | List experience           |
| `POST`   | `/api/experience`           | Create experience         |
| `PUT`    | `/api/experience/:id`       | Update experience         |
| `DELETE` | `/api/experience/:id`       | Delete experience         |
| `GET`    | `/api/projects`             | List projects             |
| `POST`   | `/api/projects`             | Create project            |
| `PUT`    | `/api/projects/:id`         | Update project            |
| `DELETE` | `/api/projects/:id`         | Delete project            |
| `GET`    | `/api/education`            | List education            |
| `POST`   | `/api/education`            | Create education entry    |
| `PUT`    | `/api/education/:id`        | Update education          |
| `DELETE` | `/api/education/:id`        | Delete education          |
| `GET`    | `/api/certifications`       | List certifications       |
| `POST`   | `/api/certifications`       | Create certification      |
| `PUT`    | `/api/certifications/:id`   | Update certification      |
| `DELETE` | `/api/certifications/:id`   | Delete certification      |
| `GET`    | `/api/posts`                | List posts (+ `?category=Tech`) |
| `POST`   | `/api/posts`                | Create post               |
| `GET`    | `/api/posts/:id`            | Get single post           |
| `PUT`    | `/api/posts/:id`            | Update post               |
| `DELETE` | `/api/posts/:id`            | Delete post               |

---

## 🛠 Useful Commands

```bash
npm run db:push     # Sync schema to SQLite (no migration file)
npm run db:migrate  # Create migration + push
npm run db:seed     # Seed database with initial data
npm run db:studio   # Open Prisma Studio (visual DB browser)
npm run db:reset    # Drop & recreate database, re-seed
npm run build       # prisma generate + next build
```

---

## 🗄 Database Schema

| Model           | Key Fields                                      |
|-----------------|-------------------------------------------------|
| `Hero`          | name, title, location, email, phone, linkedin, github, summary |
| `Skill`         | category, items, order                          |
| `Experience`    | role, company, companyUrl, period, desc, order  |
| `Project`       | name, tech, desc, githubUrl, liveUrl, order     |
| `Education`     | degree, school, schoolUrl, period, detail, order|
| `Certification` | title, org, year, credentialUrl, order          |
| `Post`          | category, title, excerpt, date, readTime, body, tags (JSON) |

---

## 🎨 Tech Stack

| Layer    | Technology                         |
|----------|------------------------------------|
| Frontend | Next.js 15, React 19, TypeScript   |
| Styling  | Tailwind CSS, DM Serif Display, Sora |
| Backend  | Next.js Route Handlers (API)       |
| ORM      | Prisma 5                           |
| Database | SQLite (file-based, zero config)   |
| State    | React Context API + fetch          |

---

## 🔒 Production Notes

- Protect `/cms` with **NextAuth.js** authentication
- For production deploy, swap SQLite for **PostgreSQL** (change `provider = "postgresql"` in schema)
- Set `DATABASE_URL` in your hosting environment (Vercel, Railway, etc.)
