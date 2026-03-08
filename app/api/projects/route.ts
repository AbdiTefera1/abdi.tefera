// app/api/projects/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError } from "@/lib/api";

export async function GET() {
  try {
    const items = await prisma.project.findMany({ orderBy: { order: "asc" } });
    return ok(items);
  } catch (e) { return serverError(e); }
}

export async function POST(req: NextRequest) {
  try {
    const { name, tech, desc, githubUrl, liveUrl, order } = await req.json();
    if (!name || !tech) return err("name and tech are required");
    const item = await prisma.project.create({
      data: { name, tech, desc, githubUrl: githubUrl ?? "", liveUrl: liveUrl ?? "", order: order ?? 0 },
    });
    return ok(item, 201);
  } catch (e) { return serverError(e); }
}
