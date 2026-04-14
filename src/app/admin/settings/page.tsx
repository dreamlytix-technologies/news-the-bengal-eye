"use client";

import { useState } from "react";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    siteName: "The Bengal Eye",
    siteDescription: "",
    siteUrl: "https://thebengaleye.in",
    language: "en",
    primaryColor: "#C41E3A",
    defaultMetaTitle: "",
    defaultMetaDescription: "",
    googleAnalyticsId: "",
    facebookUrl: "",
    twitterUrl: "",
    instagramUrl: "",
    youtubeUrl: "",
    adminEmail: "",
    emailOnComment: true,
    emailOnSubscriber: true,
    weeklyDigest: false,
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  const handleFaviconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFaviconPreview(url);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-base font-bold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Settings
            </h1>
            <p className="text-[10px] text-gray-500">
              Manage your site configuration and preferences
            </p>
          </div>
          <div className="flex items-center gap-2">
            {saved && (
              <span className="flex items-center gap-1 text-green-600 text-[10px] font-medium">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Settings saved!
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
              Save Settings
            </button>
          </div>
        </div>
      </div>

      {/* Content area - scrollable */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {/* General Settings */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                General Settings
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Site Name
                </label>
                <input
                  type="text"
                  value={form.siteName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, siteName: e.target.value }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Site Description
                </label>
                <textarea
                  rows={2}
                  value={form.siteDescription}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, siteDescription: e.target.value }))
                  }
                  placeholder="A brief description of your news portal..."
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Site URL
                </label>
                <input
                  type="url"
                  value={form.siteUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, siteUrl: e.target.value }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Language
                </label>
                <select
                  value={form.language}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, language: e.target.value }))
                  }
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                >
                  <option value="en">English</option>
                  <option value="bn">Bengali</option>
                  <option value="hi">Hindi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Appearance
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Primary Color
                </label>
                <div className="mt-1 flex items-center gap-3">
                  <input
                    type="color"
                    value={form.primaryColor}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, primaryColor: e.target.value }))
                    }
                    className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={form.primaryColor}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, primaryColor: e.target.value }))
                    }
                    className="w-28 px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                  <div
                    className="px-3 py-1.5 rounded-lg text-white text-[10px] font-semibold"
                    style={{ background: form.primaryColor }}
                  >
                    Preview
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Logo
                </label>
                {logoPreview ? (
                  <div className="mt-1 relative inline-block">
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="h-16 object-contain rounded-md border border-gray-200 p-2"
                    />
                    <button
                      onClick={() => setLogoPreview(null)}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-colors text-[10px]"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="mt-1 flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-200 rounded-md cursor-pointer hover:border-[#C41E3A] hover:bg-red-50 transition-colors">
                    <svg
                      className="w-6 h-6 text-gray-300 mb-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-[10px] text-gray-400 text-center">
                      Click to upload logo
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleLogoChange}
                    />
                  </label>
                )}
                <p className="text-[9px] text-gray-400 mt-1">
                  Recommended: PNG or SVG, max height 60px
                </p>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Favicon
                </label>
                {faviconPreview ? (
                  <div className="mt-1 relative inline-block">
                    <img
                      src={faviconPreview}
                      alt="Favicon preview"
                      className="w-12 h-12 object-contain rounded-md border border-gray-200 p-1"
                    />
                    <button
                      onClick={() => setFaviconPreview(null)}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-colors text-[10px]"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="mt-1 flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed border-gray-200 rounded-md cursor-pointer hover:border-[#C41E3A] hover:bg-red-50 transition-colors">
                    <svg
                      className="w-5 h-5 text-gray-300 mb-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p className="text-[10px] text-gray-400 text-center">
                      Upload
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFaviconChange}
                    />
                  </label>
                )}
                <p className="text-[9px] text-gray-400 mt-1">
                  32x32px or 64x64px, ICO or PNG
                </p>
              </div>
            </div>
          </div>

          {/* SEO Defaults */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                SEO Defaults
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Default Meta Title
                </label>
                <input
                  type="text"
                  value={form.defaultMetaTitle}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, defaultMetaTitle: e.target.value }))
                  }
                  placeholder="The Bengal Eye - Latest News from Bengal"
                  maxLength={70}
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
                <p className="text-[9px] text-gray-400 mt-0.5 text-right">
                  {form.defaultMetaTitle.length}/70
                </p>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Default Meta Description
                </label>
                <textarea
                  rows={2}
                  value={form.defaultMetaDescription}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      defaultMetaDescription: e.target.value.slice(0, 160),
                    }))
                  }
                  placeholder="Your go-to source for the latest news, politics, sports, and culture from Bengal and beyond."
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none"
                />
                <p
                  className={`text-[9px] mt-0.5 text-right ${
                    160 - form.defaultMetaDescription.length < 20
                      ? "text-amber-500"
                      : "text-gray-400"
                  }`}
                >
                  {160 - form.defaultMetaDescription.length} chars remaining
                </p>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Google Analytics ID
                </label>
                <input
                  type="text"
                  value={form.googleAnalyticsId}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      googleAnalyticsId: e.target.value,
                    }))
                  }
                  placeholder="G-XXXXXXXXXX"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-emerald-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Social Media Links
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={form.facebookUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, facebookUrl: e.target.value }))
                  }
                  placeholder="https://facebook.com/thebengaleye"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Twitter / X URL
                </label>
                <input
                  type="url"
                  value={form.twitterUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, twitterUrl: e.target.value }))
                  }
                  placeholder="https://x.com/thebengaleye"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={form.instagramUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, instagramUrl: e.target.value }))
                  }
                  placeholder="https://instagram.com/thebengaleye"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  YouTube URL
                </label>
                <input
                  type="url"
                  value={form.youtubeUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, youtubeUrl: e.target.value }))
                  }
                  placeholder="https://youtube.com/@thebengaleye"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
            </div>
          </div>

          {/* Email & Notifications */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-amber-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Email &amp; Notifications
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                  Admin Notification Email
                </label>
                <input
                  type="email"
                  value={form.adminEmail}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, adminEmail: e.target.value }))
                  }
                  placeholder="admin@thebengaleye.in"
                  className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-100">
                <div>
                  <label className="text-xs text-gray-700 cursor-pointer">
                    Email on new comment
                  </label>
                  <p className="text-[9px] text-gray-400">
                    Receive an email when a reader posts a comment
                  </p>
                </div>
                <button
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      emailOnComment: !f.emailOnComment,
                    }))
                  }
                  className={`relative w-8 h-4 rounded-full transition-colors ${
                    form.emailOnComment ? "bg-[#C41E3A]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${
                      form.emailOnComment
                        ? "translate-x-4"
                        : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-100">
                <div>
                  <label className="text-xs text-gray-700 cursor-pointer">
                    Email on new subscriber
                  </label>
                  <p className="text-[9px] text-gray-400">
                    Get notified when someone subscribes to the newsletter
                  </p>
                </div>
                <button
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      emailOnSubscriber: !f.emailOnSubscriber,
                    }))
                  }
                  className={`relative w-8 h-4 rounded-full transition-colors ${
                    form.emailOnSubscriber ? "bg-[#C41E3A]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${
                      form.emailOnSubscriber
                        ? "translate-x-4"
                        : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between py-2 border-t border-gray-100">
                <div>
                  <label className="text-xs text-gray-700 cursor-pointer">
                    Weekly digest
                  </label>
                  <p className="text-[9px] text-gray-400">
                    Receive a weekly summary of site activity
                  </p>
                </div>
                <button
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      weeklyDigest: !f.weeklyDigest,
                    }))
                  }
                  className={`relative w-8 h-4 rounded-full transition-colors ${
                    form.weeklyDigest ? "bg-[#C41E3A]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${
                      form.weeklyDigest ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom save button */}
          <div className="flex justify-end pb-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#C41E3A] text-white text-xs font-semibold rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
