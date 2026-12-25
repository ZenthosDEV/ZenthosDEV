import { redirect } from "next/navigation";
import NewsManagerClient from "@/app/components/NewsManagerClient";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { getAllArticles } from "@/app/lib/news-queries";

export const dynamic = "force-dynamic";

export default async function ManageNewsPage() {
  const session = await getWebmasterSession();
  if (!session) {
    redirect("/account");
  }

  const articles = await getAllArticles();
  return <NewsManagerClient initialArticles={articles} />;
}
