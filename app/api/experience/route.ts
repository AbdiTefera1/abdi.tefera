// app/api/experience/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    const items = await prisma.experience.findMany({ orderBy: { order: "asc" } });
    return ok(items);
  } catch (e) { return serverError(e); }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { role, company, companyUrl, period, desc, order } = body;
    if (!role || !company) return err("role and company are required");
    const item = await prisma.experience.create({
      data: { role, company, companyUrl: companyUrl ?? "", period, desc, order: order ?? 0 },
    });
    return ok(item, 201);
  } catch (e) { return serverError(e); }
}
