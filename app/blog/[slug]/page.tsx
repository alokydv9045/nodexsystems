import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { blogPostsData } from "@/data/content";
import { siteConfig } from "@/data/siteConfig";
import { blogCoverAsset, avatarAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export function generateStaticParams() {
  return blogPostsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const postIndex = blogPostsData.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? blogPostsData[postIndex] : undefined;
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: siteConfig.legalName },
    datePublished: post.publishedAt,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="text-xs font-bold text-[#E03A2F] hover:underline"
          >
            ← Back to Engineering Journal
          </Link>

          <span className="mt-5 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-[#222222]">
            {post.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#222222] sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 border-b border-zinc-200 pb-6 text-xs font-medium text-[#6B7280]">
            <span className="inline-flex items-center gap-2">
              <Image
                src={avatarAsset(0)}
                alt={post.author}
                width={24}
                height={24}
                className="h-6 w-6 rounded-full object-cover ring-1 ring-zinc-200"
              />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#0099D6]" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-500" />
              {post.readTime}
            </span>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl bg-zinc-100">
            <Image
              src={blogCoverAsset(postIndex)}
              alt={post.title}
              width={900}
              height={480}
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-700">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-zinc-200 pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-[#222222]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
      <EstimateBannerSection />
    </>
  );
}
