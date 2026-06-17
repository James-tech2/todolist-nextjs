import { TASKS } from "@/lib/task";
import { notFound } from "next/navigation";
import TodoList from "./TodoList";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return Object.keys(TASKS).map((slug) => ({
    slug,
  }));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  if (!TASKS[slug]) {
    notFound();
  }

  return <TodoList slug={slug} />;
}
