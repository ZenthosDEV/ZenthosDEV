import Link from "next/link";
import { LayoutList, Plus } from "lucide-react";
import { notoSerif } from "@/app/fonts/fonts";

const NewsFloatingBar = () => {
  return (
    <aside
      aria-label="Webmaster news controls"
      className="fixed bottom-24 sm:bottom-10 left-1/2 -translate-x-1/2 z-[46] max-w-[calc(100vw-2rem)]"
    >
      <div className="surface flex items-center gap-1.5 sm:gap-2 rounded-full p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.95)]">
        <span
          className="hidden sm:inline-flex items-center gap-1.5 pl-3 pr-1.5 text-[11px] uppercase tracking-widest text-gold/85"
          title="Signed in as Webmaster"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(201,168,106,0.9)]" aria-hidden="true" />
          Webmaster
        </span>

        <Link
          href="/news/create"
          className={`${notoSerif.className} btn-premium inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          <Plus size={16} aria-hidden="true" />
          <span>Create Post</span>
        </Link>

        <Link
          href="/news/manage"
          className={`${notoSerif.className} inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ivory/15 bg-white/5 px-4 py-2 text-xs sm:text-sm text-ivory/85 transition-colors hover:border-gold/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          <LayoutList size={15} aria-hidden="true" />
          <span>Manage</span>
        </Link>
      </div>
    </aside>
  );
};

export default NewsFloatingBar;
