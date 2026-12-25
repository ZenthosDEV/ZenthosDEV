import NewsFloatingBar from "@/app/components/NewsFloatingBar";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { getPublishedArticles } from "@/app/lib/news-queries";
import { formatNewsDate } from "@/app/lib/news-validation";
import NewsComponent from "../../components/NewsComponent";
import { notoSerif } from "../../fonts/fonts";

export const dynamic = "force-dynamic";

interface NewsListItem {
  date: string;
  title: string;
  content: string;
  slug?: string;
  imageUrl?: string;
}

const FALLBACK_NEWS: NewsListItem[] = [
  {
    date: "27th Dec 2025",
    title: "Game Update",
    content: "3D Model Creation in Blender",
  },
  {
    date: "10th Sep 2025",
    title: "Dev Update",
    content: "Unity Animation Rigging",
  },
  {
    date: "10th Oct 2024",
    title: "Dev Update",
    content: "Darkvale Game Development",
  },
];

export default async function NewsPage() {
  const [articles, session] = await Promise.all([
    getPublishedArticles(),
    getWebmasterSession(),
  ]);

  const items: NewsListItem[] =
    articles.length > 0
      ? articles.map((article) => ({
          date: formatNewsDate(article.publishedAt ?? article.createdAt),
          title: article.category,
          content: article.title,
          slug: article.slug,
          imageUrl:
            article.coverImage?.thumbUrl ?? article.coverImage?.url ?? undefined,
        }))
      : FALLBACK_NEWS;

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col gap-y-6 px-4 sm:px-6 py-8 sm:py-12 pb-28">
      <div className="text-center">
        <h1
          className={`${notoSerif.className} text-3xl sm:text-4xl font-medium uppercase tracking-wide text-white`}
        >
          Studio News &amp; Devlogs
        </h1>
        <p
          className={`${notoSerif.className} mt-2 text-sm sm:text-base text-white/70`}
        >
          Latest progress updates from the Zenthos Games team.
        </p>
      </div>
      <div className="flex flex-col gap-y-4">
        {items.map((item) => (
          <NewsComponent key={item.slug ?? item.content} {...item} />
        ))}
      </div>

      {session && <NewsFloatingBar />}
    </main>
  );
}
