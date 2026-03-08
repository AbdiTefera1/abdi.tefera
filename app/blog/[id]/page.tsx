"use client";

import { useParams } from "next/navigation";
import { usePortfolio } from "@/lib/context";
import { PostReader } from "@/components/blog/PostReader";
import { CATEGORIES } from "@/lib/data";
import Link from "next/link";

export default function BlogPostPage() {
  const params = useParams();
  const { data } = usePortfolio();
  const postId = Number(params?.id);
  const post = data.posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#06080f] flex items-center justify-center text-slate-500 flex-col gap-4">
        <p className="text-lg">Post not found.</p>
        <Link href="/blog" className="text-sm text-emerald-400 no-underline hover:underline">← Back to Blog</Link>
      </div>
    );
  }

  const cfg = CATEGORIES[post.category];

  return (
    <div
      className="min-h-screen bg-[#06080f] text-slate-300"
      style={{
        backgroundImage: "linear-gradient(rgba(99,211,180,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(99,211,180,0.025) 1px,transparent 1px)",
        backgroundSize: "80px 80px",
      }}
    >
      <PostReader post={post} />
    </div>
  );
}
