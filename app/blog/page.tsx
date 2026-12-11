import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { blogPostsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogCoverAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Journal & Tech Insights",
  description:
    "Practical engineering guides on Next.js, MERN stack, AI School ERPs, QR verification, AI automation, and MVP budgeting.",
  path: "/blog",
  keywords: [
    "Next.js Engineering Blog",
    "MERN Stack MVP Guide",
    "EdTech Architecture",
    "QR Verification Security",
  ],
});

export default function BlogPage() {
  const categories = Array.from(new Set(blogPostsData.map((p) => p.category)));

  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            title="NodeX Engineering Journal"
            subtitle="Deep-dive articles on full-stack architecture, security, and building software that scales."
          />
          <a
            href="/rss.xml"
            className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-bold text-[#222222] hover:border-[#E03A2F] hover:text-[#E03A2F]"
          >
            RSS Feed
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#222222] px-4 py-1.5 text-xs font-semibold text-white">
            All Posts ({blogPostsData.length})
          </span>
          {categories.map((cat) => {
            const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
            return (
              <Link
                key={cat}
                href={`/blog/category/${slug}`}
                className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#6B7280] ring-1 ring-zinc-200 transition hover:text-[#222222]"
              >
                {cat}
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {blogPostsData.map((post, idx) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="relative flex h-48 flex-col justify-between overflow-hidden bg-[#222222] p-5 text-white">
                  <Image
                    src={blogCoverAsset(idx)}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/55 to-black/25" />
                  <span className="relative z-10 w-fit rounded-full bg-[#FAD200] px-3 py-1 text-[10px] font-bold uppercase text-[#222222]">
                    {post.category}
                  </span>
                  <h2 className="relative z-10 mt-4 line-clamp-2 text-base font-bold leading-snug">
                    {post.title}
                  </h2>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-xs text-[#6B7280]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#E03A2F]" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0099D6]" />
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t border-zinc-100 px-6 py-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                >
                  Read Article ({post.readTime}) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
