import { notFound, redirect } from "next/navigation";
import NewsEditorForm from "@/app/components/NewsEditorForm";
import { getWebmasterSession } from "@/app/lib/auth-guard";
import { getArticleById } from "@/app/lib/news-queries";

export const dynamic = "force-dynamic";

export default async function EditNewsPage(props: {
  params: Promise<{ id: string }>;
}) {
  const session = await getWebmasterSession();
  if (!session) {
    redirect("/account");
  }

  const { id } = await props.params;
  const article = await getArticleById(id);
  if (!article) {
    notFound();
  }

  return <NewsEditorForm mode="edit" initialArticle={article} />;
}
