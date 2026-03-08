// app/api/posts/route.ts
// GET  /api/posts              → list all posts (tags parsed to array)
// GET  /api/posts?category=Tech → filter by category
// POST /api/posts              → create new post

import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError, parseTags, stringifyTags } from "@/lib/api";

function serialize(post: any) {
  return { ...post, tags: parseTags(post.tags) };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const where = category ? { category } : {};
    const posts = await prisma.post.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return ok(posts.map(serialize));
  } catch (e) { return serverError(e); }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category, title, excerpt, date, readTime, body: postBody, tags } = body;

    if (!title || !category) return err("title and category are required");

    const post = await prisma.post.create({
      data: {
        category,
        title,
        excerpt:  excerpt  ?? "",
        date:     date     ?? new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
        readTime: readTime ?? "5 min",
        body:     postBody ?? "",
        tags:     stringifyTags(tags ?? []),
      },
    });

    return ok(serialize(post), 201);
  } catch (e) { return serverError(e); }
}
