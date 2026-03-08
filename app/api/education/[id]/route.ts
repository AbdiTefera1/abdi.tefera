// app/api/education/[id]/route.ts
import { NextRequest, NextResponse } from "next/server"; // ← import NextResponse if not already
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

// Optional helper type for reuse across methods
type DynamicParams = { params: Promise<{ id: string }> };

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params; // ← await + destructure
    const item = await prisma.education.findUnique({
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
    const { id } = await params; // ← await here too
    const body = await req.json();
    const { degree, school, schoolUrl, period, detail, order } = body;

    if (!degree || !school) return err("degree and school are required");

    const item = await prisma.education.update({
      where: { id: Number(id) },
      data: {
        degree,
        school,
        schoolUrl: schoolUrl ?? "",
        period,
        detail,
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
    const { id } = await params; // ← await here
    await prisma.education.delete({
      where: { id: Number(id) },
    });
    return ok({ deleted: Number(id) });
  } catch (e) {
    return serverError(e);
  }
}