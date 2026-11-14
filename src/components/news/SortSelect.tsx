"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function SortSelect({ value }: { value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const change = (sort: string) => {
    const sp = new URLSearchParams(params.toString());
    sp.delete("page");
    if (sort === "latest") sp.delete("sort");
    else sp.set("sort", sort);
    const qs = sp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      সাজান:
      <select
        value={value}
        onChange={(e) => change(e.target.value)}
        className="px-3 py-1.5 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none"
      >
        <option value="latest">সর্বশেষ</option>
        <option value="popular">সবচেয়ে বেশি পঠিত</option>
        <option value="oldest">পুরনো আগে</option>
      </select>
    </label>
  );
}
