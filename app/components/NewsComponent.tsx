import NextImage from "next/image";
import Link from "next/link";
import { notoSerif } from "../fonts/fonts";

type NewsComponentProps = {
  date: string;
  title: string;
  content: string;
  slug?: string;
  imageUrl?: string;
};

const NewsComponent = ({
  date,
  title,
  content,
  slug,
  imageUrl,
}: NewsComponentProps) => {
  const href = slug ? `/news/${slug}` : "/news";
  const thumbnail = imageUrl || "/static/image_news_01.png";
  const isRemote = /^https?:\/\//i.test(thumbnail);

  return (
    <article className="surface surface-hover group flex w-full flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl p-4">
      <div className="flex flex-1 flex-col items-start justify-between gap-y-2">
        <span
          className={`${notoSerif.className} rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 text-xs text-gold`}
        >
          {date}
        </span>
        <div className="flex flex-col items-start justify-center">
          <h3
            className={`${notoSerif.className} text-base sm:text-lg font-light text-ivory/65`}
          >
            {title}
          </h3>
          <span
            className={`${notoSerif.className} text-lg sm:text-xl font-medium text-ivory`}
          >
            {content}
          </span>
        </div>
        <Link
          href={href}
          className={`${notoSerif.className} text-sm text-red-300 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-gold`}
        >
          Read more
        </Link>
      </div>
      {isRemote ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="w-full sm:w-[155px] h-[90px] shrink-0 rounded-xl border border-gold/25 object-cover shadow-lg shadow-black/60 transition-transform duration-500 group-hover:scale-[1.03]"
          alt={`${content} thumbnail`}
          src={thumbnail}
        />
      ) : (
        <NextImage
          className="w-full sm:w-[155px] h-auto shrink-0 rounded-xl border border-gold/25 object-cover shadow-lg shadow-black/60 transition-transform duration-500 group-hover:scale-[1.03]"
          alt={`${content} thumbnail`}
          src={thumbnail}
          height={80}
          width={145}
        />
      )}
    </article>
  );
};

export default NewsComponent;
