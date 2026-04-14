"use client";

import { useState } from "react";
import Pagination from "@/components/admin/Pagination";

interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: "Active" | "Unsubscribed";
}

const initialSubscribers: Subscriber[] = [
  { id: "1", email: "rahul.sharma@gmail.com", subscribedAt: "2025-03-20", status: "Active" },
  { id: "2", email: "sneha.reddy@yahoo.com", subscribedAt: "2025-03-19", status: "Active" },
  { id: "3", email: "bijit.deka@outlook.com", subscribedAt: "2025-03-18", status: "Active" },
  { id: "4", email: "preethi.kapoor@gmail.com", subscribedAt: "2025-03-17", status: "Active" },
  { id: "5", email: "arjun.mehta@proton.me", subscribedAt: "2025-03-16", status: "Unsubscribed" },
  { id: "6", email: "vikram.singh@gmail.com", subscribedAt: "2025-03-15", status: "Active" },
  { id: "7", email: "meera.iyer@hotmail.com", subscribedAt: "2025-03-14", status: "Active" },
  { id: "8", email: "sourav.banerjee@gmail.com", subscribedAt: "2025-03-13", status: "Active" },
  { id: "9", email: "tanvi.shah@yahoo.com", subscribedAt: "2025-03-12", status: "Unsubscribed" },
  { id: "10", email: "dipankar.baruah@gmail.com", subscribedAt: "2025-03-11", status: "Active" },
];

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>(initialSubscribers);
  const [filterStatus, setFilterStatus] = useState("all");
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; email: string } | null>(null);

  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = subscribers.filter((s) => {
    if (filterStatus === "all") return true;
    return s.status.toLowerCase() === filterStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const active = subscribers.filter((s) => s.status === "Active").length;
  const unsubscribed = subscribers.filter((s) => s.status === "Unsubscribed").length;

  const toggleStatus = (id: string) =>
    setSubscribers((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "Active" ? "Unsubscribed" : "Active" }
          : s
      )
    );

  const removeSubscriber = (id: string) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    setConfirmDelete(null);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Subscribers
          </h1>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {subscribers.length} total &middot; <span className="text-green-600 font-medium">{active} active</span> &middot; <span className="text-gray-400">{unsubscribed} unsubscribed</span>
          </p>
        </div>
      </div>

      {/* Table area */}
      <div className="flex-1 overflow-auto p-4 pb-0">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-[5]">
                <tr>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Subscribed On
                  </th>
                  <th className="px-3 py-2.5 text-center">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider bg-transparent border border-gray-200 rounded px-1.5 py-1 focus:outline-none cursor-pointer"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="unsubscribed">Unsubscribed</option>
                    </select>
                  </th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((s, i) => (
                  <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-3 py-2.5 text-[10px] text-gray-400">{i + 1}</td>
                    <td className="px-3 py-2.5">
                      <span className="text-[11px] text-gray-900 font-medium">{s.email}</span>
                    </td>
                    <td className="px-3 py-2.5 hidden sm:table-cell">
                      <span className="text-[11px] text-gray-400">{s.subscribedAt}</span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <button
                        onClick={() => toggleStatus(s.id)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                          s.status === "Active"
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {s.status}
                      </button>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => setConfirmDelete({ id: s.id, email: s.email })}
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

          {filtered.length === 0 && (
            <div className="py-10 text-center">
              <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-400 text-xs">No subscribers found</p>
            </div>
          )}
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} label="subscribers" onPageChange={setPage} />

      {/* Delete Confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-sm shadow-xl">
            <div className="p-6 text-center">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-red-100">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                Delete Subscriber?
              </h3>
              <p className="text-xs text-gray-500">
                Are you sure you want to remove <strong>{confirmDelete.email}</strong> from the subscriber list? This action cannot be undone.
              </p>
            </div>
            <div className="px-6 pb-5 flex items-center justify-center gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => removeSubscriber(confirmDelete.id)}
                className="px-4 py-2 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
