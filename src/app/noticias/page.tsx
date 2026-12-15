import type { Metadata } from "next";
import { Empty } from "@/components/empty";
import { PageTitle } from "@/components/page-title";
import { PostCard } from "@/components/post-card";
import { getNoticias } from "@/lib/content";

export const metadata: Metadata = { title: "Notícias" };

export default function NewsPage() {
  const list = getNoticias();
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
      <PageTitle>Notícias</PageTitle>
      {list.length === 0 ? (
        <Empty title="Nenhuma notícia publicada ainda" />
      ) : (
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {list.map((n) => (
            <PostCard key={n.slug} {...n} />
          ))}
        </div>
      )}
    </div>
  );
}
