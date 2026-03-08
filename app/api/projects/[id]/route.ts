// app/api/projects/[id]/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

// Optional reusable type for clarity
type DynamicParams = { params: Promise<{ id: string }> };

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await + destructure
    const item = await prisma.project.findUnique({
      where: { id: Number(id) },
    });
    if (!item) return err("Not found", 404);
    return ok(item);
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
    const { name, tech, desc, githubUrl, liveUrl, order } = await req.json();

    if (!name || !tech) return err("name and tech are required");

    const item = await prisma.project.update({
      where: { id: Number(id) },
      data: {
        name,
        tech,
        desc,
        githubUrl: githubUrl ?? "",
        liveUrl: liveUrl ?? "",
        order: order ?? 0,
      },
    });
    return ok(item);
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
    await prisma.project.delete({
      where: { id: Number(id) },
    });
    return ok({ deleted: Number(id) });
  } catch (e) {
    return serverError(e);
  }
}