"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";
import MediaPicker from "./MediaPicker";
import { useAdmin, useLoad } from "./AdminContext";
import { Button, ConfirmDialog, Field, inputClass, Toggle } from "./ui";
import { api } from "@/lib/client-api";
import { readingTime, slugify } from "@/lib/format";
import type { Category, NewsArticle } from "@/types";

type FormState = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  authorBio: string;
  tags: string;
  metaTitle: string;
  metaDescription: string;
  status: NewsArticle["status"];
  scheduledAt: string;
  isFeatured: boolean;
  isBreaking: boolean;
};

/** ISO → value for <input type="datetime-local"> in the browser's timezone. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function fromArticle(a?: NewsArticle): FormState {
  return {
    title: a?.title ?? "",
    slug: a?.slug ?? "",
    category: a?.category.slug ?? "",
    excerpt: a?.excerpt ?? "",
    content: a?.content ?? "",
    image: a?.image ?? "",
    author: a?.author ?? "",
    authorBio: a?.authorBio ?? "",
    tags: a?.tags.join(", ") ?? "",
    metaTitle: a?.metaTitle ?? "",
    metaDescription: a?.metaDescription ?? "",
    status: a?.status ?? "draft",
    scheduledAt: toLocalInput(a?.scheduledAt ?? null),
    isFeatured: a?.isFeatured ?? false,
    isBreaking: a?.isBreaking ?? false,
  };
}

export default function ArticleForm({ article }: { article?: NewsArticle }) {
  const router = useRouter();
  const { can, toast, user } = useAdmin();
  const canPublish = can("publish");
  const [form, setForm] = useState<FormState>(() => fromArticle(article));
  const [slugTouched, setSlugTouched] = useState(!!article);
  const [metaTouched, setMetaTouched] = useState(!!article);
  const [saving, setSaving] = useState<string | null>(null);
  const [errors, setErrors] = useState<string | null>(null);
  const [picker, setPicker] = useState<null | ((url: string, alt?: string) => void)>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  // Status as last saved on the server (drives button labels and the "View live" link).
  const [savedStatus, setSavedStatus] = useState(article?.status);
  const cats = useLoad(() => api<{ items: Category[] }>("/api/admin/categories"), []);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));

  const onTitle = (title: string) =>
    setForm((f) => ({
      ...f,
      title,
      slug: slugTouched ? f.slug : slugify(title),
      metaTitle: metaTouched ? f.metaTitle : title.slice(0, 70),
    }));

  const save = async (status: FormState["status"]) => {
    setErrors(null);
    if (!form.title.trim()) return setErrors("Headline is required.");
    if (!form.category) return setErrors("Choose a category.");
    if (status !== "draft" && !form.content.replace(/<[^>]+>/g, "").trim()) return setErrors("Write the article content before publishing.");
    if (status === "scheduled" && !form.scheduledAt) return setErrors("Pick a date and time to schedule.");

    setSaving(status);
    const payload = {
      ...form,
      status,
      scheduledAt: status === "scheduled" ? new Date(form.scheduledAt).toISOString() : null,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      const r = article
        ? await api<{ article: NewsArticle }>(`/api/admin/articles/${article.id}`, { method: "PATCH", json: payload })
        : await api<{ article: NewsArticle }>("/api/admin/articles", { method: "POST", json: payload });
      toast(status === "published" ? "Article published" : status === "scheduled" ? "Article scheduled" : "Draft saved");
      if (!article) router.replace(`/admin/news/edit/${r.article.id}`);
      else {
        setForm(fromArticle(r.article));
        setSavedStatus(r.article.status);
      }
      router.refresh();
    } catch (e) {
      setErrors((e as Error).message);
    } finally {
      setSaving(null);
    }
  };

  const remove = async () => {
    if (!article) return;
    try {
      await api(`/api/admin/articles/${article.id}`, { method: "DELETE" });
      toast("Article deleted");
      router.push("/admin/news");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  };

  const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
  const charLeft = 160 - form.metaDescription.length;
  const words = form.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const isLive = article && savedStatus !== "draft";

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="bg-white border-b border-gray-200 pl-14 pr-4 md:px-4 py-3 sticky top-0 z-10 flex-shrink-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Link href="/admin/news" className="text-gray-400 hover:text-gray-700" aria-label="Back">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                {article ? "Edit Article" : "New Article"}
              </h1>
              <p className="text-[10px] text-gray-500">
                {article ? `Last updated ${new Date(article.updatedAt).toLocaleString("en-IN")}` : "Create and publish a news article"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {isLive && (
              <Link href={`/news/${article.slug}`} target="_blank" className="text-xs text-emerald-600 hover:underline mr-1">
                View live ↗
              </Link>
            )}
            {article && (
              <Button variant="ghost" className="!text-red-600" onClick={() => setConfirmDelete(true)}>
                Delete
              </Button>
            )}
            <Button variant="secondary" loading={saving === "draft"} disabled={!!saving} onClick={() => save("draft")}>
              {savedStatus === "published" ? "Unpublish to Draft" : "Save Draft"}
            </Button>
            {canPublish && form.status === "scheduled" ? (
              <Button loading={saving === "scheduled"} disabled={!!saving} onClick={() => save("scheduled")}>
                Schedule
              </Button>
            ) : canPublish ? (
              <Button loading={saving === "published"} disabled={!!saving} onClick={() => save("published")}>
                {savedStatus === "published" ? "Update" : "Publish Now"}
              </Button>
            ) : null}
          </div>
        </div>
        {errors && <p className="mt-2 text-[11px] text-red-600 bg-red-50 border border-red-200 rounded px-2 py-1">{errors}</p>}
        {!canPublish && (
          <p className="mt-2 text-[10px] text-amber-700">As an author you can save drafts; an editor will review and publish them.</p>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <input
                type="text"
                placeholder="খবরের শিরোনাম…"
                value={form.title}
                onChange={(e) => onTitle(e.target.value)}
                className="w-full text-lg font-bold text-gray-900 placeholder-gray-300 border-0 focus:outline-none"
                style={{ fontFamily: "var(--font-playfair)" }}
                aria-label="Headline"
              />
              <div className="mt-1.5 flex items-center gap-2 text-[10px] text-gray-400">
                <span>URL: /news/</span>
                <input
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", e.target.value);
                  }}
                  onBlur={() => form.slug && set("slug", slugify(form.slug))}
                  placeholder="auto-generated-slug"
                  className="flex-1 font-mono text-[#C41E3A] bg-transparent border-b border-dashed border-gray-200 focus:outline-none focus:border-gray-400"
                  aria-label="Slug"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <Field label="Excerpt / Summary" hint={`${form.excerpt.length} / 300`}>
                <textarea
                  rows={2}
                  maxLength={300}
                  placeholder="এক-দুই বাক্যে খবরের সারাংশ…"
                  value={form.excerpt}
                  onChange={(e) => set("excerpt", e.target.value)}
                  className="w-full text-sm text-gray-700 placeholder-gray-300 border-0 focus:outline-none resize-none leading-relaxed"
                />
              </Field>
            </div>

            <div className="flex-1 flex flex-col">
              <RichTextEditor content={form.content} onChange={(html) => set("content", html)} onPickImage={(insert) => setPicker(() => insert)} />
              <p className="text-[10px] text-gray-400 mt-1 text-right">
                {words} words · ~{readingTime(form.content)} min read
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 space-y-2.5">
              <h3 className="text-xs font-bold text-gray-900">Publish Settings</h3>
              <Field label="Status">
                <select
                  value={form.status}
                  onChange={(e) => set("status", e.target.value as FormState["status"])}
                  className={inputClass}
                  disabled={!canPublish}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </Field>
              {form.status === "scheduled" && (
                <Field label="Publish at">
                  <input type="datetime-local" value={form.scheduledAt} onChange={(e) => set("scheduledAt", e.target.value)} className={inputClass} />
                </Field>
              )}
              <Field label="Category *">
                <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputClass}>
                  <option value="">Select category</option>
                  {cats.data?.items.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Author (byline)" hint={`Defaults to ${user.name}`}>
                <input value={form.author} onChange={(e) => set("author", e.target.value)} placeholder={user.name} className={inputClass} />
              </Field>
              <Field label="Author bio">
                <input value={form.authorBio} onChange={(e) => set("authorBio", e.target.value)} placeholder="যেমন: ক্রীড়া সাংবাদিক" className={inputClass} />
              </Field>
              <div className="border-t border-gray-100 pt-1">
                <Toggle label="Featured on homepage" checked={form.isFeatured} onChange={(v) => set("isFeatured", v)} />
                <Toggle label="Breaking news (ticker)" checked={form.isBreaking} onChange={(v) => set("isBreaking", v)} />
              </div>
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <h3 className="text-xs font-bold text-gray-900 mb-2">Featured Image</h3>
              {form.image ? (
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.image} alt="Featured" loading="lazy" decoding="async" className="w-full aspect-video object-cover rounded-md bg-gray-100" />
                  <div className="absolute top-1.5 right-1.5 flex gap-1">
                    <button
                      type="button"
                      onClick={() => setPicker(() => (url: string) => set("image", url))}
                      className="px-2 h-5 bg-black/60 text-white rounded-full text-[9px] hover:bg-black/80"
                    >
                      Replace
                    </button>
                    <button type="button" onClick={() => set("image", "")} className="w-5 h-5 bg-black/60 text-white rounded-full text-[10px] hover:bg-black/80" aria-label="Remove image">
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPicker(() => (url: string) => set("image", url))}
                  className="flex flex-col items-center justify-center w-full aspect-[21/9] border-2 border-dashed border-gray-200 rounded-md hover:border-[#C41E3A] hover:bg-red-50 transition-colors"
                >
                  <span className="text-[11px] text-gray-500">Choose from library or upload</span>
                </button>
              )}
              <p className="text-[9px] text-gray-400 mt-1.5">Recommended: 1600 × 900px (16:9), max 10 MB — uploads are resized and converted to WebP automatically</p>
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <h3 className="text-xs font-bold text-gray-900 mb-2">Tags</h3>
              <input value={form.tags} onChange={(e) => set("tags", e.target.value)} placeholder="ক্রিকেট, কলকাতা (comma separated)" className={inputClass} />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {tags.map((t) => (
                    <span key={t} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded-full">
                      #{t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 space-y-2.5">
              <h3 className="text-xs font-bold text-gray-900">SEO Settings</h3>
              {form.title && (
                <div className="p-2.5 bg-gray-50 rounded-md border border-gray-200">
                  <p className="text-[9px] text-gray-400 mb-1 font-medium">Google preview</p>
                  <p className="text-xs text-blue-700 font-medium truncate">{form.metaTitle || form.title}</p>
                  <p className="text-[9px] text-green-700 truncate">thebengaleye.in/news/{form.slug}</p>
                  <p className="text-[10px] text-gray-600 line-clamp-2 mt-0.5">{form.metaDescription || form.excerpt || "No meta description set."}</p>
                </div>
              )}
              <Field label="Meta title" hint={`${form.metaTitle.length}/70`}>
                <input
                  value={form.metaTitle}
                  maxLength={70}
                  onChange={(e) => {
                    setMetaTouched(true);
                    set("metaTitle", e.target.value);
                  }}
                  className={inputClass}
                />
              </Field>
              <Field label="Meta description" hint={<span className={charLeft < 20 ? "text-amber-500" : ""}>{charLeft} characters remaining</span>}>
                <textarea
                  rows={2}
                  value={form.metaDescription}
                  onChange={(e) => set("metaDescription", e.target.value.slice(0, 160))}
                  className={`${inputClass} resize-none`}
                />
              </Field>
            </div>
          </div>
        </div>
      </div>

      {picker && (
        <MediaPicker
          onClose={() => setPicker(null)}
          onSelect={(m) => {
            picker(m.url, m.alt);
            setPicker(null);
          }}
        />
      )}
      {confirmDelete && (
        <ConfirmDialog
          title="Delete article?"
          message="This article and all of its comments will be permanently deleted."
          confirmLabel="Delete"
          onConfirm={remove}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </div>
  );
}
