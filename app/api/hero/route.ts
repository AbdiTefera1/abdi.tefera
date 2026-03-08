// app/api/hero/route.ts
// GET  /api/hero   → fetch hero
// PUT  /api/hero   → update hero

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    let hero = await prisma.hero.findUnique({ where: { id: 1 } });

    // Auto-create default if missing
    if (!hero) {
      hero = await prisma.hero.create({
        data: {
          id:       1,
          name:     "Abdi Tefera",
          title:    "Software Engineer & Full-Stack Developer",
          location: "Addis Ababa, Ethiopia",
          email:    "abditefera11@gmail.com",
          phone:    "+251 940 050 709",
          linkedin: "https://linkedin.com/in/abdi-tefera",
          github:   "https://github.com/abditefera",
          summary:  "Detail-oriented Software Engineer with hands-on experience in full-stack development.",
        },
      });
    }

    return ok(hero);
  } catch (e) {
    return serverError(e);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, title, location, email, phone, linkedin, github, summary } = body;

    if (!name || !title) return err("name and title are required");

    const hero = await prisma.hero.upsert({
      where:  { id: 1 },
      update: { name, title, location, email, phone, linkedin, github, summary },
      create: { id: 1, name, title, location, email, phone, linkedin, github, summary },
    });

    return ok(hero);
  } catch (e) {
    return serverError(e);
  }
}
