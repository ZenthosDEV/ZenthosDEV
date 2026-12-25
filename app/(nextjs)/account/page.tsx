import Link from "next/link";
import { LayoutList, Lock, LogOut, Newspaper } from "lucide-react";
import { signIn, signOut } from "@/auth";
import { UilDiscord } from "@/app/icons/UilDiscord";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { notoSerif } from "../../fonts/fonts";

export const dynamic = "force-dynamic";

export default async function AccountPage(props: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, session] = await Promise.all([
    props.searchParams,
    getWebmasterSession(),
  ]);

  const isUnauthorized = error === "Unauthorized" || error === "AccessDenied";

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-lg items-center justify-center px-4 py-12">
      <div className="surface flex w-full flex-col items-center gap-y-4 rounded-3xl p-8 sm:p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-500/40 bg-red-950/50 text-red-400">
          <Lock size={26} aria-hidden="true" />
        </div>
        <h1 className={`${notoSerif.className} text-2xl sm:text-3xl font-medium text-ivory`}>
          Account Locked
        </h1>
        <p className={`${notoSerif.className} text-sm sm:text-base leading-relaxed text-ivory/70`}>
          Player accounts are currently under development and will open in an upcoming update.
        </p>

        <Link
          href="/"
          className={`${notoSerif.className} mt-2 inline-flex items-center rounded-full border border-ivory/15 bg-white/10 px-6 py-2.5 text-sm text-white transition hover:border-gold/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
        >
          Back to Home
        </Link>

        <div className="mt-4 w-full border-t border-gold/15 pt-5">
          {session ? (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-2.5">
                {session.user.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={session.user.image}
                    alt=""
                    className="h-8 w-8 rounded-full border border-gold/40 object-cover"
                  />
                )}
                <div className="text-left">
                  <p className={`${notoSerif.className} text-sm text-ivory`}>
                    {session.user.name ?? "Webmaster"}
                  </p>
                  <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-gold">
                    Webmaster
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <Link
                  href="/news"
                  className={`${notoSerif.className} inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-white/5 px-4 py-1.5 text-xs text-ivory/85 transition hover:border-gold/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                >
                  <Newspaper size={13} aria-hidden="true" />
                  <span>News</span>
                </Link>
                <Link
                  href="/news/manage"
                  className={`${notoSerif.className} btn-premium inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-white transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                >
                  <LayoutList size={13} aria-hidden="true" />
                  <span>Manage Posts</span>
                </Link>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/account" });
                  }}
                >
                  <button
                    type="submit"
                    className={`${notoSerif.className} inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-950/35 px-4 py-1.5 text-xs text-red-300 transition hover:border-red-400 hover:text-red-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                  >
                    <LogOut size={13} aria-hidden="true" />
                    <span>Sign out</span>
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              {isUnauthorized && (
                <p
                  role="alert"
                  className="mb-1 w-full rounded-xl border border-red-500/40 bg-red-950/50 px-3 py-2 text-xs text-red-200"
                >
                  This Discord account is not authorized for webmaster access.
                </p>
              )}
              <form
                action={async () => {
                  "use server";
                  await signIn("discord", { redirectTo: "/news" });
                }}
                className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-ivory/60"
              >
                <span className={notoSerif.className}>Webmaster?</span>
                <button
                  type="submit"
                  className={`${notoSerif.className} inline-flex items-center gap-1.5 text-red-300 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-gold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded`}
                >
                  <UilDiscord className="h-4 w-4" aria-hidden="true" />
                  <span>Sign in with Discord</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
