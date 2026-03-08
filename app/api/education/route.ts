// app/api/education/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    const items = await prisma.education.findMany({ orderBy: { order: "asc" } });
    return ok(items);
  } catch (e) { return serverError(e); }
}

export async function POST(req: NextRequest) {
  try {
    const { degree, school, schoolUrl, period, detail, order } = await req.json();
    if (!degree || !school) return err("degree and school are required");
    const item = await prisma.education.create({
      data: { degree, school, schoolUrl: schoolUrl ?? "", period, detail, order: order ?? 0 },
    });
    return ok(item, 201);
  } catch (e) { return serverError(e); }
}
