"use client";

import { useState } from "react";
import Image from "next/image";
import Pagination from "@/components/admin/Pagination";

interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Author" | "Moderator";
  avatar: string;
  status: "Active" | "Inactive";
  joinDate: string;
  lastLogin: string;
  articles: number;
  phone: string;
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "Arka Mukherjee",
    email: "arka@thebengaleye.in",

    role: "Admin",
    avatar: "https://picsum.photos/seed/user1/200/200",
    status: "Active",
    joinDate: "12 Jan 2024",
    lastLogin: "Today, 10:32 AM",
    articles: 142,
    phone: "+91 98301 45678",
  },
  {
    id: "2",
    name: "Priya Sharma",
    email: "priya@thebengaleye.in",

    role: "Editor",
    avatar: "https://picsum.photos/seed/user2/200/200",
    status: "Active",
    joinDate: "5 Mar 2024",
    lastLogin: "Yesterday, 6:15 PM",
    articles: 87,
    phone: "+91 98765 43210",
  },
  {
    id: "3",
    name: "Rahul Das",
    email: "rahul@thebengaleye.in",

    role: "Author",
    avatar: "https://picsum.photos/seed/user3/200/200",
    status: "Active",
    joinDate: "18 Jun 2024",
    lastLogin: "2 days ago",
    articles: 34,
    phone: "+91 90123 67890",
  },
  {
    id: "4",
    name: "Sneha Roy",
    email: "sneha@thebengaleye.in",

    role: "Moderator",
    avatar: "https://picsum.photos/seed/user4/200/200",
    status: "Inactive",
    joinDate: "22 Sep 2024",
    lastLogin: "2 weeks ago",
    articles: 0,
    phone: "+91 87654 32109",
  },
];

const roleColors: Record<string, { text: string; bg: string }> = {
  Admin: { text: "#C41E3A", bg: "#FEF2F2" },
  Editor: { text: "#2563EB", bg: "#EFF6FF" },
  Author: { text: "#059669", bg: "#ECFDF5" },
  Moderator: { text: "#7C3AED", bg: "#F5F3FF" },
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "Author" as User["role"],
    phone: "",
  });

  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = users.filter(
    (u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const removeUser = (id: string) =>
    setUsers((prev) => prev.filter((u) => u.id !== id));

  const toggleStatus = (id: string) =>
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
          : u
      )
    );

  const addUser = () => {
    if (!newUser.name || !newUser.email) return;
    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      avatar: `https://picsum.photos/seed/${Date.now()}/200/200`,
      status: "Active",
      joinDate: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      lastLogin: "Never",
      articles: 0,
      phone: newUser.phone || "Not provided",
    };
    setUsers((prev) => [...prev, user]);
    setNewUser({ name: "", email: "", role: "Author", phone: "" });
    setShowAddModal(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex items-center justify-between flex-shrink-0">
        <div>
          <h1
            className="text-base font-bold text-gray-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Users
          </h1>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {users.length} total users
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add User
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-0">
        {/* Users table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-[5]">
                <tr>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2.5">
                    User
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2.5 hidden sm:table-cell">
                    Role
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2.5 hidden md:table-cell">
                    Details
                  </th>
                  <th className="text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2.5">
                    Status
                  </th>
                  <th className="text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-3 py-2.5">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    {/* User info */}
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <Image
                          src={user.avatar}
                          alt={user.name}
                          width={28}
                          height={28}
                          className="rounded-full object-cover ring-1 ring-gray-100"
                        />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-900">{user.name}</p>
                          <p className="text-[9px] text-gray-400">{user.phone}</p>
                          <p className="text-[9px] text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-3 py-2.5 hidden sm:table-cell">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          color: roleColors[user.role].text,
                          background: roleColors[user.role].bg,
                        }}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Details */}
                    <td className="px-3 py-2.5 hidden md:table-cell">
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-gray-500">Joined: {user.joinDate}</p>
                        <p className="text-[10px] text-gray-500">Last login: {user.lastLogin}</p>
                        <p className="text-[10px] text-gray-500">Articles: {user.articles}</p>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-3 py-2.5">
                      <button
                        onClick={() => toggleStatus(user.id)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                          user.status === "Active"
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {user.status}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-0.5">
                        <button
                          onClick={() => setEditUser({ ...user })}
                          className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Edit"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => removeUser(user.id)}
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <p className="text-gray-400 text-xs">No users found</p>
            </div>
          )}
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} label="users" onPageChange={setPage} />

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2
                className="text-base font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Add New User
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                  placeholder="Enter full name"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email (Login)
                </label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  placeholder="user@thebengaleye.in"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={newUser.phone}
                  onChange={(e) =>
                    setNewUser({ ...newUser, phone: e.target.value })
                  }
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      role: e.target.value as User["role"],
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Author">Author</option>
                  <option value="Moderator">Moderator</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addUser}
                disabled={!newUser.name || !newUser.email}
                className="px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2
                className="text-base font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Edit User
              </h2>
              <button
                onClick={() => setEditUser(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editUser.name}
                  onChange={(e) =>
                    setEditUser({ ...editUser, name: e.target.value })
                  }
                  placeholder="Enter full name"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Email (Login)
                </label>
                <input
                  type="email"
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                  placeholder="user@thebengaleye.in"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={editUser.phone}
                  onChange={(e) =>
                    setEditUser({ ...editUser, phone: e.target.value })
                  }
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={editUser.role}
                  onChange={(e) =>
                    setEditUser({
                      ...editUser,
                      role: e.target.value as User["role"],
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Author">Author</option>
                  <option value="Moderator">Moderator</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setEditUser(null)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setUsers((prev) =>
                    prev.map((u) =>
                      u.id === editUser.id
                        ? { ...u, name: editUser.name, email: editUser.email, phone: editUser.phone, role: editUser.role }
                        : u
                    )
                  );
                  setEditUser(null);
                }}
                disabled={!editUser.name || !editUser.email}
                className="px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
