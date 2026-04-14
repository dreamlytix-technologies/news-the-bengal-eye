"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: string;
  dimensions: string;
  uploadedBy: string;
  uploadedAt: string;
  type: string;
}

const initialMedia: MediaItem[] = [
  { id: "m1", name: "champions-trophy.jpg", url: "https://picsum.photos/seed/champ/800/450", size: "1.2 MB", dimensions: "1200x675", uploadedBy: "Aritra Ghosh", uploadedAt: "2026-04-12", type: "image/jpeg" },
  { id: "m2", name: "kolkata-skyline.jpg", url: "https://picsum.photos/seed/kolkata/800/450", size: "2.4 MB", dimensions: "1920x1080", uploadedBy: "Sneha Roy", uploadedAt: "2026-04-11", type: "image/jpeg" },
  { id: "m3", name: "durga-puja-2026.jpg", url: "https://picsum.photos/seed/durga/800/450", size: "1.8 MB", dimensions: "1600x900", uploadedBy: "Aritra Ghosh", uploadedAt: "2026-04-10", type: "image/jpeg" },
  { id: "m4", name: "eden-gardens-test.jpg", url: "https://picsum.photos/seed/eden/800/450", size: "3.1 MB", dimensions: "2400x1350", uploadedBy: "Rahul Sen", uploadedAt: "2026-04-09", type: "image/jpeg" },
  { id: "m5", name: "howrah-bridge-night.jpg", url: "https://picsum.photos/seed/howrah/800/450", size: "0.9 MB", dimensions: "1200x800", uploadedBy: "Sneha Roy", uploadedAt: "2026-04-08", type: "image/jpeg" },
  { id: "m6", name: "bengal-floods-relief.jpg", url: "https://picsum.photos/seed/floods/800/450", size: "1.5 MB", dimensions: "1400x788", uploadedBy: "Aritra Ghosh", uploadedAt: "2026-04-07", type: "image/jpeg" },
  { id: "m7", name: "cm-press-meet.jpg", url: "https://picsum.photos/seed/press/800/450", size: "0.7 MB", dimensions: "1024x576", uploadedBy: "Rahul Sen", uploadedAt: "2026-04-06", type: "image/jpeg" },
  { id: "m8", name: "sundarbans-tiger.jpg", url: "https://picsum.photos/seed/tiger/800/450", size: "2.0 MB", dimensions: "1800x1200", uploadedBy: "Sneha Roy", uploadedAt: "2026-04-05", type: "image/jpeg" },
  { id: "m9", name: "metro-expansion.jpg", url: "https://picsum.photos/seed/metro/800/450", size: "1.1 MB", dimensions: "1280x720", uploadedBy: "Aritra Ghosh", uploadedAt: "2026-04-04", type: "image/jpeg" },
  { id: "m10", name: "rabindranath-jayanti.jpg", url: "https://picsum.photos/seed/tagore/800/450", size: "1.6 MB", dimensions: "1500x844", uploadedBy: "Rahul Sen", uploadedAt: "2026-04-03", type: "image/jpeg" },
  { id: "m11", name: "startup-hub-saltlake.jpg", url: "https://picsum.photos/seed/startup/800/450", size: "0.8 MB", dimensions: "1200x675", uploadedBy: "Sneha Roy", uploadedAt: "2026-04-02", type: "image/jpeg" },
  { id: "m12", name: "rasgulla-festival.jpg", url: "https://picsum.photos/seed/rasgulla/800/450", size: "1.3 MB", dimensions: "1400x788", uploadedBy: "Aritra Ghosh", uploadedAt: "2026-04-01", type: "image/jpeg" },
];

export default function AdminMediaPage() {
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showBulkDelete, setShowBulkDelete] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Upload simulation state
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const copyUrl = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = (id: string) => {
    setMedia((prev) => prev.filter((m) => m.id !== id));
    setSelected((prev) => prev.filter((s) => s !== id));
    setDeleteTarget(null);
  };

  const handleBulkDelete = () => {
    setMedia((prev) => prev.filter((m) => !selected.includes(m.id)));
    setSelected([]);
    setShowBulkDelete(false);
  };

  const simulateUpload = () => {
    setUploading(true);
    setUploadProgress(0);
  };

  useEffect(() => {
    if (!uploading) return;
    if (uploadProgress >= 100) {
      const timeout = setTimeout(() => {
        const newItem: MediaItem = {
          id: `m${Date.now()}`,
          name: `upload-${Date.now()}.jpg`,
          url: `https://picsum.photos/seed/${Date.now()}/800/450`,
          size: "1.0 MB",
          dimensions: "1200x675",
          uploadedBy: "Admin",
          uploadedAt: new Date().toISOString().split("T")[0],
          type: "image/jpeg",
        };
        setMedia((prev) => [newItem, ...prev]);
        setUploading(false);
        setUploadProgress(0);
        setShowUploadModal(false);
      }, 400);
      return () => clearTimeout(timeout);
    }
    const interval = setInterval(() => {
      setUploadProgress((prev) => Math.min(prev + Math.random() * 15 + 5, 100));
    }, 200);
    return () => clearInterval(interval);
  }, [uploading, uploadProgress]);

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      simulateUpload();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateUpload();
    }
  };

  const deleteTargetItem = media.find((m) => m.id === deleteTarget);

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 flex-shrink-0">
        <div>
          <h1
            className="text-base font-bold text-gray-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Media Library
          </h1>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {media.length} files
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-lg">
              <span className="text-xs font-medium text-red-700">
                {selected.length} selected
              </span>
              <button
                className="text-xs text-red-600 hover:underline"
                onClick={() => setShowBulkDelete(true)}
              >
                Delete Selected
              </button>
            </div>
          )}

          {/* View toggle */}
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 transition-colors ${viewMode === "grid" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
              title="Grid view"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 transition-colors ${viewMode === "list" ? "bg-gray-100 text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
              title="List view"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Upload
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-auto p-4">
        {viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {media.map((item) => (
              <div
                key={item.id}
                className={`group rounded-xl overflow-hidden bg-white shadow-sm border transition-all ${
                  selected.includes(item.id)
                    ? "ring-2 ring-[#C41E3A] border-transparent"
                    : "border-gray-100 hover:shadow-md"
                }`}
              >
                <div className="relative aspect-square">
                  <Image
                    src={item.url}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                    <button
                      onClick={() => toggleSelect(item.id)}
                      className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                      title="Select"
                    >
                      {selected.includes(item.id) ? (
                        <svg className="w-4 h-4 text-[#C41E3A]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <button
                      onClick={() => copyUrl(item)}
                      className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
                      title="Copy URL"
                    >
                      {copiedId === item.id ? (
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      )}
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item.id)}
                      className="p-1.5 bg-white rounded-lg shadow-sm hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  {/* Selected indicator (always visible) */}
                  {selected.includes(item.id) && (
                    <div className="absolute top-2 left-2">
                      <div className="w-5 h-5 bg-[#C41E3A] rounded-md flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
                <div className="px-2.5 py-2">
                  <p className="text-[11px] font-medium text-gray-900 truncate">{item.name}</p>
                  <p className="text-[9px] text-gray-400 mt-0.5">{item.size}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-[5]">
                  <tr>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Preview
                    </th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                      Size
                    </th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">
                      Dimensions
                    </th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                      Uploaded By
                    </th>
                    <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                      Date
                    </th>
                    <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {media.map((item) => (
                    <tr
                      key={item.id}
                      className={`hover:bg-gray-50 transition-colors ${selected.includes(item.id) ? "bg-red-50/30" : ""}`}
                    >
                      <td className="px-3 py-2.5">
                        <div className="relative w-10 h-10 rounded overflow-hidden flex-shrink-0">
                          <Image
                            src={item.url}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <p className="text-[11px] font-semibold text-gray-900 truncate max-w-[200px]">{item.name}</p>
                        <p className="text-[9px] text-gray-400 mt-0.5">{item.type}</p>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600 hidden sm:table-cell">
                        {item.size}
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600 hidden md:table-cell">
                        {item.dimensions}
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600 hidden lg:table-cell">
                        {item.uploadedBy}
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-500 hidden lg:table-cell">
                        {item.uploadedAt}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center justify-end gap-0.5">
                          <button
                            onClick={() => toggleSelect(item.id)}
                            className={`p-1 rounded transition-colors ${selected.includes(item.id) ? "text-[#C41E3A] bg-red-50" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"}`}
                            title="Select"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => copyUrl(item)}
                            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Copy URL"
                          >
                            {copiedId === item.id ? (
                              <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                              </svg>
                            )}
                          </button>
                          <button
                            onClick={() => setDeleteTarget(item.id)}
                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {media.length === 0 && (
          <div className="py-16 text-center">
            <svg className="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-400 text-xs">No media files yet</p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="mt-3 text-xs text-[#C41E3A] hover:underline font-medium"
            >
              Upload your first image
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-xl">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3
                className="text-sm font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Upload Media
              </h3>
              <button
                onClick={() => {
                  if (!uploading) {
                    setShowUploadModal(false);
                    setUploadProgress(0);
                  }
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5">
              {!uploading ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleFileDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
                    dragOver
                      ? "border-[#C41E3A] bg-red-50/50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <svg className="w-10 h-10 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <p className="text-sm text-gray-600 font-medium">Drop files here or click to browse</p>
                  <p className="text-[10px] text-gray-400 mt-1">Supports JPG, PNG, GIF, WebP</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="py-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-900 truncate">Uploading...</p>
                      <p className="text-[10px] text-gray-400">{Math.round(uploadProgress)}%</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-[#C41E3A] rounded-full transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteTarget && deleteTargetItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Delete Image?</h3>
            <p className="text-xs text-gray-600 mb-4 truncate">
              {deleteTargetItem.name}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="text-sm text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteTarget)}
                className="bg-red-600 text-white text-sm rounded-lg px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk delete modal */}
      {showBulkDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-2">
              Delete {selected.length} images?
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setShowBulkDelete(false)}
                className="text-sm text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkDelete}
                className="bg-red-600 text-white text-sm rounded-lg px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
