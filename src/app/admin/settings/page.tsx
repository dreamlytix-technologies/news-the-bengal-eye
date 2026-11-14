"use client";

import { useState } from "react";
import MediaPicker from "@/components/admin/MediaPicker";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Button, Card, ErrorState, Field, inputClass, LoadingState, PageHeader, Toggle } from "@/components/admin/ui";
import { api } from "@/lib/client-api";
import type { SiteSettings } from "@/types";

type Key = keyof SiteSettings;
const SECTIONS = ["General", "Branding", "SEO", "Social", "Comments & Email"] as const;

export default function SettingsPage() {
  const { toast } = useAdmin();
  const [tab, setTab] = useState<(typeof SECTIONS)[number]>("General");
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [picker, setPicker] = useState<null | "logoUrl" | "faviconUrl">(null);
  const load = useLoad(async () => {
    const r = await api<{ settings: SiteSettings }>("/api/admin/settings");
    setForm(r.settings);
    return r;
  }, []);

  if (load.error) return <ErrorState message={load.error} onRetry={load.reload} />;
  if (!form) return <LoadingState />;

  const set = <K extends Key>(k: K, v: SiteSettings[K]) => {
    setForm({ ...form, [k]: v });
    setDirty(true);
  };
  const text = (k: Key, label: string, opts: { hint?: string; type?: string; placeholder?: string; area?: boolean } = {}) => (
    <Field label={label} hint={opts.hint}>
      {opts.area ? (
        <textarea rows={3} className={`${inputClass} resize-none`} value={String(form[k])} onChange={(e) => set(k, e.target.value as never)} />
      ) : (
        <input type={opts.type ?? "text"} placeholder={opts.placeholder} className={inputClass} value={String(form[k])} onChange={(e) => set(k, e.target.value as never)} />
      )}
    </Field>
  );

  const save = async () => {
    setSaving(true);
    try {
      const r = await api<{ settings: SiteSettings }>("/api/admin/settings", { method: "PUT", json: form });
      setForm(r.settings);
      setDirty(false);
      toast("Settings saved — the public site is updated");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(false);
    }
  };

  const imageField = (k: "logoUrl" | "faviconUrl", label: string, hint: string) => (
    <Field label={label} hint={hint}>
      <div className="flex items-center gap-3">
        <div className="w-24 h-14 rounded-lg border border-dashed border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden">
          {form[k] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form[k]} alt={label} className="max-w-full max-h-full object-contain" />
          ) : (
            <span className="text-[9px] text-gray-400">None</span>
          )}
        </div>
        <Button variant="secondary" onClick={() => setPicker(k)}>Choose…</Button>
        {form[k] && <Button variant="ghost" onClick={() => set(k, "")}>Remove</Button>}
      </div>
    </Field>
  );

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Site Settings"
        subtitle={dirty ? "You have unsaved changes" : "All changes saved"}
        actions={
          <Button loading={saving} disabled={!dirty} onClick={save}>
            Save Settings
          </Button>
        }
      />
      <div className="px-4 pt-3 flex gap-1.5 flex-wrap">
        {SECTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setTab(s)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border ${tab === s ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto p-4">
        <Card className="p-5 max-w-3xl space-y-4">
          {tab === "General" && (
            <>
              {text("siteName", "Site name")}
              {text("tagline", "Tagline")}
              {text("siteDescription", "Site description", { area: true, hint: "Shown in the footer and the About page" })}
              {text("siteUrl", "Site URL", { type: "url", hint: "Used for canonical links, sitemap and RSS" })}
              <Field label="Language">
                <select className={inputClass} value={form.language} onChange={(e) => set("language", e.target.value)}>
                  <option value="bn">বাংলা (Bengali)</option>
                  <option value="en">English</option>
                </select>
              </Field>
            </>
          )}
          {tab === "Branding" && (
            <>
              {imageField("logoUrl", "Logo", "Replaces the text logo in the header. Transparent PNG/SVG, about 300×80.")}
              {imageField("faviconUrl", "Favicon", "Square PNG/ICO, 64×64 or larger.")}
              <Field label="Primary colour">
                <div className="flex items-center gap-2">
                  <input type="color" value={form.primaryColor} onChange={(e) => set("primaryColor", e.target.value)} className="w-10 h-8" />
                  <input className={`${inputClass} w-32 font-mono`} value={form.primaryColor} onChange={(e) => set("primaryColor", e.target.value)} />
                </div>
              </Field>
            </>
          )}
          {tab === "SEO" && (
            <>
              {text("defaultMetaTitle", "Default meta title", { hint: `${form.defaultMetaTitle.length}/70 characters` })}
              {text("defaultMetaDescription", "Default meta description", { area: true, hint: `${form.defaultMetaDescription.length}/160 characters` })}
              {text("googleAnalyticsId", "Google Analytics ID", { placeholder: "G-XXXXXXXXXX", hint: "Leave blank to disable" })}
              <p className="text-[10px] text-gray-500">
                Sitemap: <a className="text-blue-600 hover:underline" href="/sitemap.xml" target="_blank">/sitemap.xml</a> · RSS:{" "}
                <a className="text-blue-600 hover:underline" href="/rss.xml" target="_blank">/rss.xml</a> · Robots:{" "}
                <a className="text-blue-600 hover:underline" href="/robots.txt" target="_blank">/robots.txt</a>
              </p>
            </>
          )}
          {tab === "Social" && (
            <>
              {text("facebookUrl", "Facebook", { type: "url" })}
              {text("twitterUrl", "X / Twitter", { type: "url" })}
              {text("instagramUrl", "Instagram", { type: "url" })}
              {text("youtubeUrl", "YouTube", { type: "url" })}
            </>
          )}
          {tab === "Comments & Email" && (
            <>
              <Toggle label="New comments require approval before appearing" checked={form.commentsRequireApproval} onChange={(v) => set("commentsRequireApproval", v)} />
              <div className="border-t border-gray-100 pt-3">{text("adminEmail", "Admin notification email", { type: "email" })}</div>
              <Toggle label="Email me about new comments" checked={form.emailOnComment} onChange={(v) => set("emailOnComment", v)} />
              <Toggle label="Email me about new subscribers" checked={form.emailOnSubscriber} onChange={(v) => set("emailOnSubscriber", v)} />
              <Toggle label="Send weekly digest to subscribers" checked={form.weeklyDigest} onChange={(v) => set("weeklyDigest", v)} />
              <p className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 rounded p-2">
                Email preferences are stored, but sending requires an email provider (e.g. SMTP or Resend) to be configured — not set up yet.
              </p>
            </>
          )}
        </Card>
      </div>
      {picker && (
        <MediaPicker
          onClose={() => setPicker(null)}
          onSelect={(m) => {
            set(picker, m.url);
            setPicker(null);
          }}
        />
      )}
    </div>
  );
}
