// app/api/skills/[id]/route.ts
// GET    /api/skills/:id  → fetch one
// PUT    /api/skills/:id  → update
// DELETE /api/skills/:id  → delete

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

// Optional reusable type (recommended for DRY code across methods)
type DynamicParams = { params: Promise<{ id: string }> };

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await + destructure
    const skillId = Number(id);
    const skill = await prisma.skill.findUnique({ where: { id: skillId } });
    if (!skill) return err("Skill not found", 404);
    return ok(skill);
  } catch (e) {
    return serverError(e);
  }
}

export async function PUT(
  req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await here
    const skillId = Number(id);
    const body = await req.json();
    const { category, items, order } = body;

    if (!category || !items) return err("category and items are required");

    const skill = await prisma.skill.update({
      where: { id: skillId },
      data: { category, items, order: order ?? 0 },
    });

    return ok(skill);
  } catch (e) {
    return serverError(e);
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await here
    const skillId = Number(id);
    await prisma.skill.delete({ where: { id: skillId } });
    return ok({ deleted: skillId });
  } catch (e) {
    return serverError(e);
  }
}