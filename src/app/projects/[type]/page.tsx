import { notFound, redirect } from "next/navigation";

export default async function LegacyProjects({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;

  if (["course", "personal", "team", "all"].includes(type)) {
    redirect("/projects");
  }

  notFound();
}
