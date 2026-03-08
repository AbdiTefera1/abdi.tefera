// app/api/certifications/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

// Optional: define a helper type for clarity (not strictly required)
type DynamicParams = { params: Promise<{ id: string }> };

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await here
    const item = await prisma.certification.findUnique({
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
    const body = await req.json();
    const { title, org, year, credentialUrl, order } = body;

    if (!title || !org) return err("title and org are required");

    const item = await prisma.certification.update({
      where: { id: Number(id) },
      data: {
        title,
        org,
        year: year ?? "",
        credentialUrl: credentialUrl ?? "",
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
    await prisma.certification.delete({
      where: { id: Number(id) },
    });
    return ok({ deleted: Number(id) });
  } catch (e) {
    return serverError(e);
  }
}