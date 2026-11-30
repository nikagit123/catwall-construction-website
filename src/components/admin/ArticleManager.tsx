"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Edit2, Trash2, Eye, EyeOff, Check, AlertCircle, ExternalLink } from "lucide-react";
import { ArticleFormModal } from "./ArticleFormModal";

interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  category: BlogCategory;
  coverImageUrl: string;
  excerpt: string;
  content: string;
  readingTimeMinutes: number;
  seoTitle?: string | null;
  seoDescription?: string | null;
  published: boolean;
  publishedAt?: string | Date | null;
}

interface ArticleManagerProps {
  initialArticles: ArticleItem[];
  categories: BlogCategory[];
}

export function ArticleManager({ initialArticles, categories }: ArticleManagerProps) {
  const [articles, setArticles] = useState<ArticleItem[]>(initialArticles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const fetchArticles = async () => {
    try {
      const res = await fetch("/api/admin/articles");
      if (res.ok) {
        const data = await res.json();
        setArticles(data.articles || []);
      }
    } catch (err) {
      console.error("Error refreshing articles:", err);
    }
  };

  const handleTogglePublish = async (art: ArticleItem) => {
    setLoadingId(art.id);
    try {
      const res = await fetch(`/api/admin/articles/${art.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !art.published }),
      });

      if (!res.ok) throw new Error("Failed to update status");

      setArticles((prev) =>
        prev.map((a) => (a.id === art.id ? { ...a, published: !a.published } : a))
      );
      setFeedback({
        type: "success",
        msg: `Article "${art.title}" is now ${!art.published ? "published" : "draft"}.`,
      });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to update article status" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete article: "${title}"?`)) {
      return;
    }

    setLoadingId(id);
    try {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete article");

      setArticles((prev) => prev.filter((a) => a.id !== id));
      setFeedback({ type: "success", msg: "Article deleted successfully." });
      setTimeout(() => setFeedback(null), 3500);
    } catch (err) {
      setFeedback({ type: "error", msg: "Failed to delete article" });
      setTimeout(() => setFeedback(null), 3500);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Architectural Insights
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Articles &amp; Category Manager
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1 bg-surface border border-border">
            {articles.length} Articles &bull; {categories.length} Categories
          </span>
          <button
            onClick={() => {
              setEditingArticle(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2 bg-foreground text-background text-xs font-mono uppercase tracking-wider flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" /> Write Article
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 text-xs font-mono flex items-center gap-2 border ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600"
              : "bg-red-500/10 border-red-500/20 text-red-600"
          }`}
        >
          {feedback.type === "success" ? (
            <Check className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{feedback.msg}</span>
        </div>
      )}

      <div className="border border-border bg-background overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead className="bg-surface border-b border-border text-muted uppercase">
            <tr>
              <th className="p-4 w-24">Cover</th>
              <th className="p-4">Article Title &amp; Slug</th>
              <th className="p-4">Category</th>
              <th className="p-4">Read Time</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {articles.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted">
                  No articles written yet. Click &quot;Write Article&quot; to publish your first insight.
                </td>
              </tr>
            ) : (
              articles.map((art) => (
                <tr key={art.id} className="hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    <div className="relative w-16 h-12 bg-surface border border-border overflow-hidden">
                      <Image
                        src={art.coverImageUrl}
                        alt={art.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>
                  <td className="p-4 max-w-sm">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <span>{art.title}</span>
                      <Link
                        href={`/insights/${art.slug}`}
                        target="_blank"
                        className="text-muted hover:text-foreground"
                        title="View Live Article"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="text-muted text-[11px] mt-0.5">/{art.slug}</div>
                  </td>
                  <td className="p-4 uppercase">{art.category?.name || "General"}</td>
                  <td className="p-4">{art.readingTimeMinutes} min</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleTogglePublish(art)}
                      disabled={loadingId === art.id}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold border transition-colors ${
                        art.published
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/20"
                          : "bg-surface text-muted border-border hover:bg-surface/80"
                      }`}
                    >
                      {art.published ? (
                        <>
                          <Eye className="w-3 h-3" /> Published
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3" /> Draft
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingArticle(art);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 text-muted hover:text-foreground border border-border hover:border-foreground transition-colors"
                        title="Edit Article"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(art.id, art.title)}
                        disabled={loadingId === art.id}
                        className="p-1.5 text-red-500 hover:text-red-600 border border-border hover:border-red-500 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ArticleFormModal
        isOpen={isModalOpen}
        article={editingArticle}
        categories={categories}
        onClose={() => {
          setIsModalOpen(false);
          setEditingArticle(null);
        }}
        onSaved={fetchArticles}
      />
    </div>
  );
}
