"use client";

import { addItem, getContent, removeItem, updateItem, updateSection } from "@/lib/api";
import type { ListSectionKey, SiteContent, TeamItem } from "@/lib/types";
import Link from "next/link";
import { useEffect, useState } from "react";

type Tab =
  | "hero"
  | "about"
  | "services"
  | "reasons"
  | "team"
  | "partners"
  | "cta"
  | "contact";

const tabs: { id: Tab; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "Về chúng tôi" },
  { id: "services", label: "Dịch vụ" },
  { id: "reasons", label: "Lý do chọn" },
  { id: "team", label: "Đội ngũ" },
  { id: "partners", label: "Đối tác" },
  { id: "cta", label: "CTA" },
  { id: "contact", label: "Liên hệ" },
];

export function AdminPanel() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<Tab>("hero");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function load() {
    try {
      setContent(await getContent());
      setError("");
    } catch {
      setError(
        process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_API_URL
          ? "Admin đang dùng dữ liệu xem trước. Hãy cấu hình NEXT_PUBLIC_API_URL sau khi backend được deploy để bật quản trị nội dung."
          : "Không kết nối được backend (http://localhost:4000). Hãy chạy npm run start:dev trong thư mục backend.",
      );
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(section: string, payload: Record<string, unknown>) {
    setStatus("Đang lưu...");
    await updateSection(section, payload);
    await load();
    setStatus("Đã lưu");
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl p-8">
        <p className="text-red-700">{error}</p>
        <button className="mt-4 rounded bg-[#1B3A6E] px-4 py-2 text-white" onClick={() => void load()}>
          Thử lại
        </button>
      </div>
    );
  }

  if (!content) {
    return <p className="p-8">Đang tải...</p>;
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      <header className="bg-[#1B3A6E] px-6 py-4 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <h1 className="text-lg font-semibold">Quản trị nội dung Thanh Đức</h1>
          <Link href="/" className="text-sm underline">
            Xem landing page
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">
        {status ? <p className="mb-3 text-sm text-emerald-700">{status}</p> : null}
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-1.5 text-sm ${
                tab === item.id ? "bg-[#1B3A6E] text-white" : "bg-white text-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          {tab === "hero" && (
            <ObjectForm
              values={content.hero}
              fields={[
                ["eyebrow", "Dòng giới thiệu ngắn", "text"],
                ["companyName", "Tên công ty", "textarea"],
                ["description", "Mô tả Hero", "textarea"],
                ["taxId", "Mã số thuế", "text"],
                ["address", "Địa chỉ", "text"],
                ["imageUrl", "URL ảnh Hero", "text"],
              ]}
              onSave={(payload) => save("hero", payload)}
            />
          )}
          {tab === "about" && (
            <ObjectForm
              values={content.about}
              fields={[
                ["title", "Tiêu đề", "text"],
                ["body", "Nội dung", "textarea"],
                ["imageUrl", "URL ảnh", "text"],
              ]}
              onSave={(payload) => save("about", payload)}
            />
          )}
          {tab === "cta" && (
            <ObjectForm
              values={content.cta}
              fields={[
                ["headline", "Tiêu đề", "textarea"],
                ["imageUrl", "URL ảnh", "text"],
              ]}
              onSave={(payload) => save("cta", payload)}
            />
          )}
          {tab === "contact" && (
            <ObjectForm
              values={content.contact}
              fields={[
                ["title", "Tiêu đề", "text"],
                ["address", "Địa chỉ", "text"],
                ["email", "Email", "text"],
                ["phone", "Điện thoại", "text"],
              ]}
              onSave={(payload) => save("contact", payload)}
            />
          )}
          {tab === "services" && (
            <ListEditor
              title={content.services.title}
              onTitleSave={(title) => save("services", { title })}
              items={content.services.items}
              fields={[
                ["icon", "Icon (audit/accounting/tax/ma)"],
                ["label", "Nhãn EN"],
                ["title", "Tiêu đề"],
                ["description", "Mô tả"],
              ]}
              blank={{ icon: "audit", label: "", title: "", description: "" }}
              section="services"
              onReload={load}
            />
          )}
          {tab === "reasons" && (
            <ListEditor
              title={content.reasons.title}
              onTitleSave={(title) => save("reasons", { title })}
              items={content.reasons.items}
              fields={[
                ["icon", "Icon (experts/training/law/cost)"],
                ["title", "Tiêu đề"],
                ["description", "Mô tả"],
              ]}
              blank={{ icon: "experts", title: "", description: "" }}
              section="reasons"
              onReload={load}
            />
          )}
          {tab === "team" && (
            <TeamEditor
              title={content.team.title}
              items={content.team.items}
              onTitleSave={(title) => save("team", { title })}
              onReload={load}
            />
          )}
          {tab === "partners" && (
            <ListEditor
              title={content.partners.title}
              onTitleSave={(title) => save("partners", { title })}
              items={content.partners.items}
              fields={[
                ["name", "Tên đối tác"],
                ["icon", "Icon"],
                ["logoUrl", "URL logo (tuỳ chọn)"],
              ]}
              blank={{ name: "", icon: "craft", logoUrl: "" }}
              section="partners"
              onReload={load}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function ObjectForm({
  values,
  fields,
  onSave,
}: {
  values: object;
  fields: [string, string, "text" | "textarea"][];
  onSave: (payload: Record<string, unknown>) => Promise<void>;
}) {
  const [form, setForm] = useState(() => toStringRecord(values));
  useEffect(() => setForm(toStringRecord(values)), [values]);
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        void onSave(form);
      }}
    >
      {fields.map(([key, label, type]) => (
        <label key={key} className="block text-sm">
          <span className="mb-1 block font-medium">{label}</span>
          {type === "textarea" ? (
            <textarea
              className="w-full rounded border border-slate-300 p-2"
              rows={5}
              value={form[key] ?? ""}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          ) : (
            <input
              className="w-full rounded border border-slate-300 p-2"
              value={form[key] ?? ""}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          )}
        </label>
      ))}
      <button className="rounded bg-[#1B3A6E] px-4 py-2 text-white" type="submit">
        Lưu
      </button>
    </form>
  );
}

function toStringRecord(values: object): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, String(value ?? "")]),
  );
}

function ListEditor<T extends { id: string }>({
  title,
  items,
  fields,
  blank,
  section,
  onTitleSave,
  onReload,
}: {
  title: string;
  items: T[];
  fields: [string, string][];
  blank: Record<string, string>;
  section: ListSectionKey;
  onTitleSave: (title: string) => Promise<void>;
  onReload: () => Promise<void>;
}) {
  const [heading, setHeading] = useState(title);
  const [drafts, setDrafts] = useState<Record<string, Record<string, string>>>({});
  const [create, setCreate] = useState(blank);

  useEffect(() => {
    setHeading(title);
    const next: Record<string, Record<string, string>> = {};
    for (const item of items) {
      next[item.id] = Object.fromEntries(
        fields.map(([key]) => [key, String((item as Record<string, unknown>)[key] ?? "")]),
      );
    }
    setDrafts(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, title]);

  return (
    <div className="space-y-6">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void onTitleSave(heading);
        }}
      >
        <input
          className="flex-1 rounded border border-slate-300 p-2"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
        />
        <button className="rounded bg-[#1B3A6E] px-3 text-white" type="submit">
          Lưu tiêu đề
        </button>
      </form>
      {items.map((item) => (
        <div key={item.id} className="rounded-lg border border-slate-200 p-4">
          {fields.map(([key, label]) => (
            <label key={key} className="mb-2 block text-sm">
              <span className="mb-1 block">{label}</span>
              <textarea
                className="w-full rounded border border-slate-300 p-2"
                rows={key === "description" ? 4 : 2}
                value={drafts[item.id]?.[key] ?? ""}
                onChange={(e) =>
                  setDrafts({
                    ...drafts,
                    [item.id]: { ...drafts[item.id], [key]: e.target.value },
                  })
                }
              />
            </label>
          ))}
          <div className="mt-2 flex gap-2">
            <button
              className="rounded bg-[#1B3A6E] px-3 py-1 text-sm text-white"
              onClick={() => void updateItem(section, item.id, drafts[item.id]).then(onReload)}
            >
              Cập nhật
            </button>
            <button
              className="rounded bg-red-700 px-3 py-1 text-sm text-white"
              onClick={() => void removeItem(section, item.id).then(onReload)}
            >
              Xóa
            </button>
          </div>
        </div>
      ))}
      <div className="rounded-lg border border-dashed border-slate-300 p-4">
        <h3 className="mb-2 font-semibold">Thêm mục mới</h3>
        {fields.map(([key, label]) => (
          <label key={key} className="mb-2 block text-sm">
            <span className="mb-1 block">{label}</span>
            <input
              className="w-full rounded border border-slate-300 p-2"
              value={create[key] ?? ""}
              onChange={(e) => setCreate({ ...create, [key]: e.target.value })}
            />
          </label>
        ))}
        <button
          className="rounded bg-emerald-700 px-3 py-1 text-sm text-white"
          onClick={() =>
            void addItem(section, create).then(() => {
              setCreate(blank);
              return onReload();
            })
          }
        >
          Thêm
        </button>
      </div>
    </div>
  );
}

function TeamEditor({
  title,
  items,
  onTitleSave,
  onReload,
}: {
  title: string;
  items: TeamItem[];
  onTitleSave: (title: string) => Promise<void>;
  onReload: () => Promise<void>;
}) {
  const [heading, setHeading] = useState(title);
  const [drafts, setDrafts] = useState<Record<string, TeamItem>>({});
  const [create, setCreate] = useState({ name: "", photoUrl: "", bullets: "" });

  useEffect(() => {
    setHeading(title);
    setDrafts(Object.fromEntries(items.map((item) => [item.id, item])));
  }, [items, title]);

  return (
    <div className="space-y-6">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void onTitleSave(heading);
        }}
      >
        <input
          className="flex-1 rounded border p-2"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
        />
        <button className="rounded bg-[#1B3A6E] px-3 text-white" type="submit">
          Lưu tiêu đề
        </button>
      </form>
      {items.map((item) => {
        const draft = drafts[item.id] ?? item;
        return (
          <div key={item.id} className="rounded-lg border p-4">
            <input
              className="mb-2 w-full rounded border p-2"
              value={draft.name}
              onChange={(e) => setDrafts({ ...drafts, [item.id]: { ...draft, name: e.target.value } })}
            />
            <input
              className="mb-2 w-full rounded border p-2"
              value={draft.photoUrl}
              onChange={(e) =>
                setDrafts({ ...drafts, [item.id]: { ...draft, photoUrl: e.target.value } })
              }
            />
            <textarea
              className="mb-2 w-full rounded border p-2"
              rows={4}
              value={draft.bullets.join("\n")}
              onChange={(e) =>
                setDrafts({
                  ...drafts,
                  [item.id]: { ...draft, bullets: e.target.value.split("\n") },
                })
              }
            />
            <div className="flex gap-2">
              <button
                className="rounded bg-[#1B3A6E] px-3 py-1 text-sm text-white"
                onClick={() =>
                  void updateItem("team", item.id, {
                    name: draft.name,
                    photoUrl: draft.photoUrl,
                    bullets: draft.bullets,
                  }).then(onReload)
                }
              >
                Cập nhật
              </button>
              <button
                className="rounded bg-red-700 px-3 py-1 text-sm text-white"
                onClick={() => void removeItem("team", item.id).then(onReload)}
              >
                Xóa
              </button>
            </div>
          </div>
        );
      })}
      <div className="rounded-lg border border-dashed p-4">
        <h3 className="mb-2 font-semibold">Thêm thành viên</h3>
        <input
          className="mb-2 w-full rounded border p-2"
          placeholder="Họ tên"
          value={create.name}
          onChange={(e) => setCreate({ ...create, name: e.target.value })}
        />
        <input
          className="mb-2 w-full rounded border p-2"
          placeholder="URL ảnh"
          value={create.photoUrl}
          onChange={(e) => setCreate({ ...create, photoUrl: e.target.value })}
        />
        <textarea
          className="mb-2 w-full rounded border p-2"
          placeholder="Mỗi dòng một mục"
          value={create.bullets}
          onChange={(e) => setCreate({ ...create, bullets: e.target.value })}
        />
        <button
          className="rounded bg-emerald-700 px-3 py-1 text-sm text-white"
          onClick={() =>
            void addItem("team", {
              name: create.name,
              photoUrl: create.photoUrl,
              bullets: create.bullets.split("\n").filter(Boolean),
            }).then(() => {
              setCreate({ name: "", photoUrl: "", bullets: "" });
              return onReload();
            })
          }
        >
          Thêm
        </button>
      </div>
    </div>
  );
}

