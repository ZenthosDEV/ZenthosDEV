import { YouTubeEmbed } from "@next/third-parties/google";
import { getPublishedArticles } from "@/app/lib/news-queries";
import { formatNewsDate } from "@/app/lib/news-validation";
import NewsComponent from "./NewsComponent";
import { notoSerif } from "../fonts/fonts";

interface NewsCardItem {
  date: string;
  title: string;
  content: string;
  slug?: string;
  imageUrl?: string;
}

const FALLBACK_NEWS: NewsCardItem[] = [
  {
    date: "10th Oct 2024",
    title: "Dev Update",
    content: "Darkvale Game Development",
  },
  {
    date: "10th Sep 2025",
    title: "Dev Update",
    content: "Unity Animation Rigging",
  },
  {
    date: "27th Dec 2025",
    title: "Game Update",
    content: "3D Model Creation in Blender",
  },
];

const News = async () => {
  const articles = await getPublishedArticles({ limit: 3 });

  const items: NewsCardItem[] =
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
    <section className="mx-auto my-8 sm:my-12 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center gap-y-4">
          <h2
            className={`${notoSerif.className} text-2xl sm:text-3xl font-medium uppercase tracking-wide text-ivory`}
          >
            Latest News!
          </h2>
          <div className="surface w-full overflow-hidden rounded-2xl">
            <YouTubeEmbed videoid="87jY6ViRebI" params="controls=0" />
          </div>
          <p className={`${notoSerif.className} text-lg sm:text-xl text-white/85`}>
            Official Trailer
          </p>
        </div>
        <div className="flex flex-col gap-y-4">
          {items.map((item, index) => (
            <NewsComponent
              key={item.slug ?? index}
              content={item.content}
              date={item.date}
              title={item.title}
              slug={item.slug}
              imageUrl={item.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
