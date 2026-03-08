// app/api/posts/[id]/route.ts
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { ok, err, serverError, parseTags, stringifyTags } from "@/lib/api";

// Reusable type for clarity (optional but recommended)
type DynamicParams = { params: Promise<{ id: string }> };

function serialize(post: any) {
  return { ...post, tags: parseTags(post.tags) };
}

export async function GET(
  _req: NextRequest,
  { params }: DynamicParams
) {
  try {
    const { id } = await params;                // ← await + destructure
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
    });
    if (!post) return err("Post not found", 404);
    return ok(serialize(post));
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
    const { category, title, excerpt, date, readTime, body: postBody, tags } =
      await req.json();

    if (!title || !category) return err("title and category are required");

    const post = await prisma.post.update({
      where: { id: Number(id) },
      data: {
        category,
        title,
        excerpt: excerpt ?? "",
        date: date ?? "",
        readTime: readTime ?? "5 min",
        body: postBody ?? "",
        tags: stringifyTags(tags ?? []),
      },
    });

    return ok(serialize(post));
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
    await prisma.post.delete({
      where: { id: Number(id) },
    });
    return ok({ deleted: Number(id) });
  } catch (e) {
    return serverError(e);
  }
}