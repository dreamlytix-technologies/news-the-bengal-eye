"use client";

import { use } from "react";
import ArticleForm from "@/components/admin/ArticleForm";
import { useLoad } from "@/components/admin/AdminContext";
import { ErrorState, LoadingState } from "@/components/admin/ui";
import { api } from "@/lib/client-api";
import type { NewsArticle } from "@/types";

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error, loading, reload } = useLoad(() => api<{ article: NewsArticle }>(`/api/admin/articles/${id}`), [id]);

  if (loading && !data) return <LoadingState />;
  if (error || !data) return <ErrorState message={error ?? "Article not found"} onRetry={reload} />;
  // key forces a fresh form (and editor) when navigating between articles
  return <ArticleForm key={data.article.id} article={data.article} />;
}
