"use client";

import { useState } from "react";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Badge, Button, Card, ConfirmDialog, EmptyState, ErrorState, Field, inputClass, LoadingState, Modal, PageHeader, SearchInput, useDebounced } from "@/components/admin/ui";
import { api, qs } from "@/lib/client-api";
import { enDate, enDateTime, fallbackAvatar } from "@/lib/format";
import type { AdminUser, Paginated, UserRole } from "@/types";

const ROLES: { value: UserRole; label: string; desc: string; color: "red" | "blue" | "green" | "purple" }[] = [
  { value: "admin", label: "Admin", desc: "Full access including users and settings", color: "red" },
  { value: "editor", label: "Editor", desc: "Write, publish and manage all content", color: "blue" },
  { value: "author", label: "Author", desc: "Write own drafts for review", color: "green" },
  { value: "moderator", label: "Moderator", desc: "Moderate comments", color: "purple" },
];

type Draft = { id?: string; name: string; email: string; role: UserRole; phone: string; bio: string; password: string; status: "active" | "inactive" };
const empty: Draft = { name: "", email: "", role: "author", phone: "", bio: "", password: "", status: "active" };

export default function UsersPage() {
  const { toast, user: me } = useAdmin();
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [role, setRole] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [del, setDel] = useState<AdminUser | null>(null);
  const list = useLoad(() => api<Paginated<AdminUser>>(`/api/admin/users${qs({ q, role, limit: 100 })}`), [q, role]);
  const items = list.data?.items ?? [];

  const save = async () => {
    if (!draft) return;
    setBusy(true);
    try {
      const { id, password, ...rest } = draft;
      const json = { ...rest, ...(password ? { password } : {}) };
      if (id) await api(`/api/admin/users/${id}`, { method: "PATCH", json });
      else await api("/api/admin/users", { method: "POST", json: { ...json, password } });
      toast(id ? "User updated" : "User created");
      setDraft(null);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (u: AdminUser) => {
    try {
      await api(`/api/admin/users/${u.id}`, { method: "PATCH", json: { status: u.status === "active" ? "inactive" : "active" } });
      toast(u.status === "active" ? "User deactivated" : "User activated");
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  };

  const remove = async () => {
    if (!del) return;
    setBusy(true);
    try {
      await api(`/api/admin/users/${del.id}`, { method: "DELETE" });
      toast("User deleted");
      setDel(null);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Users & Roles"
        subtitle={`${items.length} staff accounts`}
        actions={
          <>
            <SearchInput value={search} onChange={setSearch} placeholder="Search name or email…" />
            <select value={role} onChange={(e) => setRole(e.target.value)} className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white" aria-label="Role">
              <option value="">All roles</option>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <Button onClick={() => setDraft(empty)}>+ Add User</Button>
          </>
        }
      />
      <div className="flex-1 overflow-auto p-4 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {ROLES.map((r) => (
            <Card key={r.value} className="p-3">
              <div className="flex items-center justify-between">
                <Badge color={r.color}>{r.label}</Badge>
                <span className="text-lg font-bold tabular-nums">{items.filter((u) => u.role === r.value).length}</span>
              </div>
              <p className="text-[10px] text-gray-500 mt-1.5">{r.desc}</p>
            </Card>
          ))}
        </div>

        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : list.loading && !list.data ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="No users found." />
        ) : (
          <Card className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-left">
                  <th className="px-4 py-2.5">User</th>
                  <th className="px-4 py-2.5">Role</th>
                  <th className="px-4 py-2.5 hidden md:table-cell text-right">Articles</th>
                  <th className="px-4 py-2.5 hidden lg:table-cell">Joined</th>
                  <th className="px-4 py-2.5 hidden lg:table-cell">Last login</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                          <Image src={u.avatar || fallbackAvatar(u.name)} unoptimized={!canOptimize(u.avatar || fallbackAvatar(u.name))} alt="" fill className="object-cover" sizes="32px" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">
                            {u.name} {u.id === me.id && <span className="text-[9px] text-gray-400">(you)</span>}
                          </p>
                          <p className="text-[10px] text-gray-400 truncate">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <Badge color={ROLES.find((r) => r.value === u.role)?.color}>{u.role}</Badge>
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-gray-600 hidden md:table-cell text-right tabular-nums">{u.articles}</td>
                    <td className="px-4 py-2.5 text-[11px] text-gray-500 hidden lg:table-cell">{enDate(u.joinDate)}</td>
                    <td className="px-4 py-2.5 text-[11px] text-gray-500 hidden lg:table-cell">{u.lastLogin ? enDateTime(u.lastLogin) : "Never"}</td>
                    <td className="px-4 py-2.5">
                      <Badge color={u.status === "active" ? "green" : "gray"}>{u.status}</Badge>
                    </td>
                    <td className="px-4 py-2.5 text-right text-[10px] font-medium space-x-3 whitespace-nowrap">
                      <button onClick={() => setDraft({ id: u.id, name: u.name, email: u.email, role: u.role, phone: u.phone, bio: u.bio, password: "", status: u.status })} className="text-blue-600 hover:underline">
                        Edit
                      </button>
                      {u.id !== me.id && (
                        <>
                          <button onClick={() => toggleStatus(u)} className="text-amber-600 hover:underline">
                            {u.status === "active" ? "Deactivate" : "Activate"}
                          </button>
                          <button onClick={() => setDel(u)} className="text-red-600 hover:underline">
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>

      {draft && (
        <Modal
          title={draft.id ? "Edit User" : "Add User"}
          onClose={() => setDraft(null)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setDraft(null)}>Cancel</Button>
              <Button loading={busy} onClick={save}>{draft.id ? "Save changes" : "Create user"}</Button>
            </>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Full name *">
              <input className={inputClass} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </Field>
            <Field label="Email *">
              <input type="email" className={inputClass} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
            </Field>
            <Field label="Role">
              <select className={inputClass} value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value as UserRole })} disabled={draft.id === me.id}>
                {ROLES.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Phone">
              <input className={inputClass} value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Bio">
                <textarea rows={2} className={`${inputClass} resize-none`} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label={draft.id ? "Reset password" : "Password *"} hint={draft.id ? "Leave blank to keep the current password. Minimum 8 characters." : "Minimum 8 characters. Share it with the user securely."}>
                <input type="password" autoComplete="new-password" className={inputClass} value={draft.password} onChange={(e) => setDraft({ ...draft, password: e.target.value })} />
              </Field>
            </div>
          </div>
        </Modal>
      )}

      {del && (
        <ConfirmDialog
          title={`Delete ${del.name}?`}
          message="This account will be removed permanently. Their articles stay published under their byline. Consider deactivating instead."
          confirmLabel="Delete"
          loading={busy}
          onConfirm={remove}
          onCancel={() => setDel(null)}
        />
      )}
    </div>
  );
}
