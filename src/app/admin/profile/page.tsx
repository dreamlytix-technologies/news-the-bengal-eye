"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MediaPicker from "@/components/admin/MediaPicker";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Badge, Button, Card, ErrorState, Field, inputClass, LoadingState, PageHeader } from "@/components/admin/ui";
import { api } from "@/lib/client-api";
import { enDate, fallbackAvatar } from "@/lib/format";
import type { AdminUser } from "@/types";

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useAdmin();
  const [form, setForm] = useState({ name: "", phone: "", bio: "", avatar: "" });
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [saving, setSaving] = useState<"profile" | "password" | null>(null);
  const [picker, setPicker] = useState(false);
  const me = useLoad(async () => {
    const r = await api<{ user: AdminUser }>("/api/auth/me");
    setForm({ name: r.user.name, phone: r.user.phone, bio: r.user.bio, avatar: r.user.avatar });
    return r.user;
  }, []);

  if (me.error) return <ErrorState message={me.error} onRetry={me.reload} />;
  if (!me.data) return <LoadingState />;
  const user = me.data;

  const saveProfile = async () => {
    setSaving("profile");
    try {
      await api("/api/auth/me", { method: "PATCH", json: form });
      toast("Profile updated");
      router.refresh();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(null);
    }
  };

  const savePassword = async () => {
    if (pw.newPassword !== pw.confirm) return toast("New passwords do not match", "error");
    setSaving("password");
    try {
      await api("/api/auth/me", { method: "PATCH", json: { currentPassword: pw.currentPassword, newPassword: pw.newPassword } });
      toast("Password changed");
      setPw({ currentPassword: "", newPassword: "", confirm: "" });
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(null);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader title="My Profile" subtitle={`${user.email} · member since ${enDate(user.joinDate)}`} />
      <div className="flex-1 overflow-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={form.avatar || fallbackAvatar(form.name)} alt="" className="w-14 h-14 rounded-full object-cover bg-gray-100" />
            <div>
              <p className="text-sm font-bold text-gray-900">{user.name}</p>
              <Badge color="blue">{user.role}</Badge>
            </div>
            <div className="ml-auto flex gap-1.5">
              <Button variant="secondary" onClick={() => setPicker(true)}>Change photo</Button>
              {form.avatar && <Button variant="ghost" onClick={() => setForm({ ...form, avatar: "" })}>Remove</Button>}
            </div>
          </div>
          <Field label="Display name (byline)">
            <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Phone">
            <input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field label="Bio">
            <textarea rows={3} className={`${inputClass} resize-none`} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          </Field>
          <div className="flex justify-end">
            <Button loading={saving === "profile"} onClick={saveProfile}>Save profile</Button>
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="text-xs font-bold text-gray-900">Change password</h3>
          <Field label="Current password">
            <input type="password" autoComplete="current-password" className={inputClass} value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
          </Field>
          <Field label="New password" hint="At least 8 characters">
            <input type="password" autoComplete="new-password" className={inputClass} value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
          </Field>
          <Field label="Confirm new password">
            <input type="password" autoComplete="new-password" className={inputClass} value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} />
          </Field>
          <div className="flex justify-end">
            <Button loading={saving === "password"} disabled={!pw.currentPassword || pw.newPassword.length < 8} onClick={savePassword}>
              Update password
            </Button>
          </div>
        </Card>
      </div>
      {picker && (
        <MediaPicker
          onClose={() => setPicker(false)}
          onSelect={(m) => {
            setForm({ ...form, avatar: m.url });
            setPicker(false);
          }}
        />
      )}
    </div>
  );
}
