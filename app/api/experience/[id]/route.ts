// app/api/experience/[id]/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

// Optional reusable type (helps keep things DRY across methods)
type DynamicParams = { params: Promise<{ id: string }> };

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await + destructure
    const item = await prisma.experience.findUnique({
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
    const { role, company, companyUrl, period, desc, order } = await req.json();

    if (!role || !company) return err("role and company are required");

    const item = await prisma.experience.update({
      where: { id: Number(id) },
      data: {
        role,
        company,
        companyUrl: companyUrl ?? "",
        period,
        desc,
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
    await prisma.experience.delete({
      where: { id: Number(id) },
    });
    return ok({ deleted: Number(id) });
  } catch (e) {
    return serverError(e);
  }
}