import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { notoSerif } from "@/app/fonts/fonts";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { getArticleBySlug } from "@/app/lib/news-queries";
import { formatNewsDate } from "@/app/lib/news-validation";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const article = await getArticleBySlug(slug, false);
  if (!article) {
    return { title: "Article Not Found | Zen Games" };
  }
  return {
    title: `${article.title} | Zen Games`,
    description: article.excerpt || article.category,
    openGraph: article.coverImage
      ? { images: [article.coverImage.displayUrl ?? article.coverImage.url] }
      : undefined,
  };
}

export default async function NewsArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const session = await getWebmasterSession();
  const article = await getArticleBySlug(slug, Boolean(session));

  if (!article) {
    notFound();
  }

  const displayDate = formatNewsDate(article.publishedAt ?? article.createdAt);

  return (
    <article className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col gap-6 px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/news"
          className={`${notoSerif.className} inline-flex items-center gap-1.5 rounded text-sm text-red-300 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to News</span>
        </Link>

        {session && (
          <Link
            href={`/news/edit/${article.id}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs text-gold transition hover:border-gold hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Pencil size={13} aria-hidden="true" />
            <span>Edit Post</span>
          </Link>
        )}
      </div>

      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`${notoSerif.className} rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs text-gold`}>
            {displayDate}
          </span>
          <span className="rounded-full border border-ivory/15 bg-white/5 px-2.5 py-0.5 text-xs text-ivory/75">
            {article.category}
          </span>
          {!article.published && (
            <span className="rounded-full border border-red-500/40 bg-red-950/50 px-2.5 py-0.5 text-xs text-red-200">
              Draft Preview
            </span>
          )}
        </div>

        <h1 className={`${notoSerif.className} text-3xl sm:text-4xl font-medium leading-tight text-ivory`}>
          {article.title}
        </h1>

        {article.excerpt && (
          <p className={`${notoSerif.className} text-base sm:text-lg leading-relaxed text-ivory/70`}>
            {article.excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-ivory/55 pt-1">
          {article.authorAvatar && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.authorAvatar}
              alt=""
              className="h-5 w-5 rounded-full border border-gold/30 object-cover"
            />
          )}
          <span>Posted by {article.authorName}</span>
        </div>
      </header>

      {article.coverImage && (
        <div className="overflow-hidden rounded-2xl border border-gold/25 shadow-2xl shadow-black/70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.coverImage.displayUrl ?? article.coverImage.url}
            alt={article.coverImage.alt || article.title}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      <div
        className={`${notoSerif.className} surface rounded-3xl p-6 sm:p-8 text-sm sm:text-base leading-relaxed text-ivory/90 [&_h2]:mt-6 [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ivory [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-medium [&_h3]:text-ivory [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-1.5 [&_blockquote]:my-5 [&_blockquote]:border-l-2 [&_blockquote]:border-gold/50 [&_blockquote]:bg-red-950/25 [&_blockquote]:px-4 [&_blockquote]:py-2.5 [&_blockquote]:italic [&_blockquote]:text-ivory/80 [&_a]:text-gold [&_a]:underline [&_a]:decoration-gold/40 hover:[&_a]:text-ivory [&_img]:my-5 [&_img]:rounded-xl [&_img]:border [&_img]:border-gold/25 [&_img]:shadow-lg [&_img]:shadow-black/60 [&_img]:max-w-full [&_img]:h-auto [&_code]:rounded [&_code]:bg-black/50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-red-200 [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-ivory/10 [&_pre]:bg-black/60 [&_pre]:p-4 [&_hr]:my-6 [&_hr]:border-0 [&_hr]:h-px [&_hr]:bg-gradient-to-r [&_hr]:from-transparent [&_hr]:via-gold/50 [&_hr]:to-transparent`}
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      {article.gallery.length > 0 && (
        <section className="flex flex-col gap-3 pt-2">
          <div className="flex items-center gap-3 border-b border-white/10 pb-2">
            <span className="h-5 w-1 rounded-full bg-red-600" aria-hidden="true" />
            <h2 className={`${notoSerif.className} text-xl uppercase tracking-wide text-ivory`}>
              Gallery
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {article.gallery.map((img, idx) => (
              <a
                key={`${img.url}-${idx}`}
                href={img.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-gold/25 bg-black/40 shadow-lg shadow-black/60 transition hover:border-gold/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.displayUrl ?? img.url}
                  alt={img.alt || `${article.title} image ${idx + 1}`}
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
