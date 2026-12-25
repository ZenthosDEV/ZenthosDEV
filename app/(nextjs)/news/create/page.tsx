import { redirect } from "next/navigation";
import NewsEditorForm from "@/app/components/NewsEditorForm";
import { getWebmasterSession } from "@/app/lib/auth-guard";

export const dynamic = "force-dynamic";

export default async function CreateNewsPage() {
  const session = await getWebmasterSession();
  if (!session) {
    redirect("/account");
  }

  return <NewsEditorForm mode="create" />;
}
