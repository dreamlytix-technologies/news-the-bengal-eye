"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import { Button, Modal, SearchInput, Spinner, useDebounced } from "./ui";
import { useAdmin, useLoad } from "./AdminContext";
import { api, qs } from "@/lib/client-api";
import type { MediaItem, Paginated } from "@/types";

/** Reads natural dimensions of an image file in the browser. */
export function imageSize(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

export async function uploadFiles(files: File[], alt = ""): Promise<MediaItem[]> {
  const form = new FormData();
  for (const f of files) {
    const { width, height } = await imageSize(f);
    form.append("file", f);
    form.append("width", String(width));
    form.append("height", String(height));
  }
  if (alt) form.append("alt", alt);
  const r = await api<{ items: MediaItem[] }>("/api/admin/media", { method: "POST", body: form });
  return r.items;
}

export default function MediaPicker({ onSelect, onClose }: { onSelect: (m: MediaItem) => void; onClose: () => void }) {
  const { toast } = useAdmin();
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const list = useLoad(() => api<Paginated<MediaItem>>(`/api/admin/media${qs({ q, limit: 60 })}`), [q]);

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      const [first] = await uploadFiles([files[0]]);
      onSelect(first);
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setUploading(false);
    }
  };

  const useUrl = async () => {
    if (!/^https?:\/\//.test(url)) return toast("Enter a full image URL (https://…)", "error");
    try {
      const r = await api<{ items: MediaItem[] }>("/api/admin/media", { method: "POST", json: { url } });
      onSelect(r.items[0]);
    } catch (e) {
      toast((e as Error).message, "error");
    }
  };

  return (
    <Modal title="Choose an image" onClose={onClose} size="lg">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search library…" />
        <Button onClick={() => fileRef.current?.click()} loading={uploading}>
          Upload new
        </Button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files)} />
      </div>
      <div className="flex gap-2 mb-4">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="…or paste an image URL"
          className="flex-1 px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none"
        />
        <Button variant="secondary" onClick={useUrl}>
          Use URL
        </Button>
      </div>
      {list.loading && !list.data ? (
        <div className="py-10 flex justify-center text-[#C41E3A]">
          <Spinner className="w-5 h-5" />
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {list.data?.items.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelect(m)}
              className="group relative aspect-video rounded-lg overflow-hidden border border-gray-200 hover:ring-2 hover:ring-[#C41E3A]"
              title={m.name}
            >
              <Image src={m.url} unoptimized={!canOptimize(m.url)} alt={m.alt || m.name} fill className="object-cover" sizes="160px" />
              <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] px-1 py-0.5 truncate opacity-0 group-hover:opacity-100">
                {m.name}
              </span>
            </button>
          ))}
          {list.data?.items.length === 0 && <p className="col-span-full text-center text-xs text-gray-400 py-8">No images found.</p>}
        </div>
      )}
    </Modal>
  );
}
