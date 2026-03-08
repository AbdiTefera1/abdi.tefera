// app/api/skills/route.ts
// GET  /api/skills   → list all skills
// POST /api/skills   → create new skill

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
    return ok(skills);
  } catch (e) {
    return serverError(e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category, items, order } = body;

    if (!category || !items) return err("category and items are required");

    const skill = await prisma.skill.create({
      data: { category, items, order: order ?? 0 },
    });

    return ok(skill, 201);
  } catch (e) {
    return serverError(e);
  }
}
