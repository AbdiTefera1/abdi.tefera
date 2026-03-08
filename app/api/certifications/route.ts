// app/api/certifications/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    const items = await prisma.certification.findMany({ orderBy: { order: "asc" } });
    return ok(items);
  } catch (e) { return serverError(e); }
}

export async function POST(req: NextRequest) {
  try {
    const { title, org, year, credentialUrl, order } = await req.json();
    if (!title || !org) return err("title and org are required");
    const item = await prisma.certification.create({
      data: { title, org, year: year ?? "", credentialUrl: credentialUrl ?? "", order: order ?? 0 },
    });
    return ok(item, 201);
  } catch (e) { return serverError(e); }
}
