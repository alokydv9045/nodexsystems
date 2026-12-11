import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { blogPostsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { blogCoverAsset } from "@/lib/assets";
import { formatDate } from "@/lib/utils";

export function JournalSection() {
  const latest = blogPostsData.slice(0, 3);

  return (
    <section className="bg-zinc-50/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Resources & Engineering Insights"
          subtitle="Practical guides on web architecture, mobile apps, AI automation, and running a software project."
          actionLabel="View All Posts"
          actionHref="/blog"
        />

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {latest.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.06}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70 transition hover:-translate-y-1 hover:shadow-xl">
                <div>
                  {/* Cover Banner */}
                  <div className="relative flex h-48 flex-col justify-between overflow-hidden bg-[#222222] p-5 text-white">
                    <Image
                      src={blogCoverAsset(idx)}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/55 to-black/25" />
                    <span className="relative z-10 w-fit rounded-full bg-[#FAD200] px-3 py-1 text-[10px] font-bold uppercase text-[#222222]">
                      {post.category}
                    </span>
                    <p className="relative z-10 line-clamp-2 text-sm font-bold text-white">
                      {post.title}
                    </p>
                  </div>

                  <div className="p-6">
                    <p className="line-clamp-3 text-sm leading-relaxed text-[#6B7280]">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#6B7280]">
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
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#222222] group-hover:text-[#E03A2F]"
                  >
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
