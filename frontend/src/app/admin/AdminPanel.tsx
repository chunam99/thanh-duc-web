"use client";

import { addItem, getContent, removeItem, updateItem, updateSection } from "@/lib/api";
import type { ListSectionKey, SiteContent } from "@/lib/types";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { FiArrowLeft, FiBriefcase, FiExternalLink, FiFileText, FiHome, FiInfo, FiMail, FiStar, FiTrendingUp, FiUsers } from "react-icons/fi";

type Tab = "hero" | "about" | "services" | "reasons" | "team" | "partners" | "cta" | "contact";
type Field = { key: string; label: string; enKey?: string; enLabel?: string; type?: "text" | "textarea"; shared?: boolean; array?: boolean };
const tabs: { id: Tab; label: string; icon: IconType }[] = [
  { id: "hero", label: "Hero / Trang chủ", icon: FiHome },
  { id: "about", label: "Giới thiệu", icon: FiFileText },
  { id: "services", label: "Dịch vụ", icon: FiBriefcase },
  { id: "reasons", label: "Lý do lựa chọn", icon: FiStar },
  { id: "team", label: "Đội ngũ", icon: FiUsers },
  { id: "partners", label: "Đối tác", icon: FiUsers },
  { id: "cta", label: "Kêu gọi hành động", icon: FiTrendingUp },
  { id: "contact", label: "Liên hệ", icon: FiMail },
];
const fields: Record<"hero" | "about" | "cta" | "contact", Field[]> = {
  hero: [
    { key: "eyebrow", label: "Dòng giới thiệu ngắn", enKey: "eyebrowEn", enLabel: "Eyebrow" },
    { key: "companyName", label: "Tên công ty", enKey: "companyNameEn", enLabel: "Company name", type: "textarea" },
    { key: "description", label: "Mô tả Hero", enKey: "descriptionEn", enLabel: "Hero description", type: "textarea" },
    { key: "tagline", label: "Thông điệp nổi bật", enKey: "taglineEn", enLabel: "Featured tagline" },
    { key: "taxId", label: "Mã số thuế", shared: true },
    { key: "address", label: "Địa chỉ", enKey: "addressEn", enLabel: "Address" },
    { key: "imageUrl", label: "URL ảnh Hero", shared: true },
  ],
  about: [
    { key: "title", label: "Tiêu đề", enKey: "titleEn", enLabel: "Title" },
    { key: "body", label: "Nội dung", enKey: "bodyEn", enLabel: "Body", type: "textarea" },
    { key: "imageUrl", label: "URL ảnh", shared: true },
  ],
  cta: [
    { key: "headline", label: "Tiêu đề", enKey: "headlineEn", enLabel: "Headline", type: "textarea" },
    { key: "imageUrl", label: "URL ảnh", shared: true },
  ],
  contact: [
    { key: "title", label: "Tiêu đề", enKey: "titleEn", enLabel: "Title" },
    { key: "address", label: "Địa chỉ", enKey: "addressEn", enLabel: "Address" },
    { key: "email", label: "Email", shared: true },
    { key: "phone", label: "Điện thoại", shared: true },
    { key: "mapUrl", label: "URL nhúng Google Maps (để trống sẽ dùng địa chỉ)", shared: true },
  ],
};
const listFields: Record<ListSectionKey, Field[]> = {
  services: [
    { key: "icon", label: "Icon", shared: true },
    { key: "label", label: "Nhãn", enKey: "labelEn", enLabel: "Label" },
    { key: "title", label: "Tiêu đề", enKey: "titleEn", enLabel: "Title" },
    { key: "description", label: "Mô tả", enKey: "descriptionEn", enLabel: "Description", type: "textarea" },
  ],
  reasons: [
    { key: "icon", label: "Icon", shared: true },
    { key: "title", label: "Tiêu đề", enKey: "titleEn", enLabel: "Title" },
    { key: "description", label: "Mô tả", enKey: "descriptionEn", enLabel: "Description", type: "textarea" },
  ],
  team: [
    { key: "name", label: "Họ tên", enKey: "nameEn", enLabel: "Name" },
    { key: "photoUrl", label: "URL ảnh", shared: true },
    { key: "bullets", label: "Thông tin (mỗi dòng một mục)", enKey: "bulletsEn", enLabel: "Details (one per line)", type: "textarea", array: true },
  ],
  partners: [
    { key: "name", label: "Tên đối tác", enKey: "nameEn", enLabel: "Partner name", type: "textarea" },
    { key: "icon", label: "Icon", shared: true },
    { key: "logoUrl", label: "URL logo", shared: true },
  ],
};

export function AdminPanel() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [tab, setTab] = useState<Tab>("hero");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  async function load() {
    try { setContent(await getContent()); setError(""); }
    catch { setError(process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_API_URL
      ? "Admin đang dùng dữ liệu xem trước. Hãy cấu hình NEXT_PUBLIC_API_URL sau khi backend được deploy."
      : "Không kết nối được backend (http://localhost:4000). Hãy chạy backend trước."); }
  }
  useEffect(() => { void load(); }, []);
  async function save(section: string, payload: Record<string, unknown>) {
    setSaving(true); setNotice("");
    try { await updateSection(section, payload); await load(); setNotice("Đã lưu thay đổi"); }
    catch (e) { setNotice(e instanceof Error ? e.message : "Không thể lưu nội dung"); }
    finally { setSaving(false); }
  }
  if (error) return <div className="grid min-h-screen place-items-center bg-[#f4f6fb] p-6"><div className="max-w-lg rounded-2xl bg-white p-8 shadow-sm"><FiInfo aria-hidden="true" className="mb-4 h-8 w-8 text-amber-500"/><h1 className="text-xl font-bold text-slate-900">Chưa tải được nội dung</h1><p className="mt-2 text-sm leading-6 text-slate-600">{error}</p><button className="mt-5 rounded-lg bg-[#263c89] px-4 py-2.5 text-sm font-semibold text-white" onClick={() => void load()}>Thử lại</button></div></div>;
  if (!content) return <div className="grid min-h-screen place-items-center bg-[#f4f6fb] text-sm text-slate-500">Đang tải quản trị nội dung…</div>;

  const active = tabs.find((item) => item.id === tab)!;
  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-800 lg:flex">
      <aside className="bg-[#19234b] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[258px] lg:shrink-0 lg:flex-col">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500 text-lg font-bold">T</div>
          <div><p className="text-sm font-bold tracking-wide">THANH ĐỨC</p><p className="mt-0.5 text-[11px] text-indigo-200">Content management</p></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 lg:block lg:flex-1 lg:overflow-y-auto">
          <p className="hidden px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[.18em] text-indigo-300 lg:block">Quản lý nội dung</p>
          {tabs.map((item) => <button key={item.id} onClick={() => { setTab(item.id); setNotice(""); }} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition lg:mb-1 lg:w-full ${tab === item.id ? "bg-[#354a9c] font-semibold text-white shadow-lg shadow-black/10" : "text-indigo-100/75 hover:bg-white/10 hover:text-white"}`}><item.icon aria-hidden="true" className="h-4 w-4 shrink-0 stroke-[1.8]"/><span>{item.label}</span></button>)}
        </nav>
        <div className="hidden border-t border-white/10 p-4 lg:block"><Link href="/" className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-indigo-100 hover:bg-white/10"><span className="flex items-center gap-2"><FiArrowLeft aria-hidden="true" className="h-3.5 w-3.5"/>Xem website</span><FiExternalLink aria-hidden="true" className="h-3.5 w-3.5"/></Link></div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 py-3 backdrop-blur sm:px-8">
          <div><p className="text-[11px] font-medium text-slate-400">Quản trị / {active.label}</p><h1 className="mt-0.5 text-lg font-bold text-[#20294f]">{active.label}</h1></div>
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 lg:hidden">Website <FiExternalLink aria-hidden="true" className="h-3.5 w-3.5"/></Link>
          <div className="hidden items-center gap-3 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500"/><span className="text-xs font-medium text-slate-500">Thanh Đức Admin</span><div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">TD</div></div>
        </header>
        <div className="mx-auto max-w-[1440px] p-4 sm:p-7 lg:p-9">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-bold tracking-tight text-[#20294f]">{active.label}</h2><p className="mt-1 text-sm text-slate-500">Quản lý nội dung hiển thị trên trang chủ.</p></div><div className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700">VI + EN · Song ngữ</div></div>
          {notice && <div className={`mb-4 rounded-xl border px-4 py-3 text-sm ${notice.includes("lưu") ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-amber-200 bg-amber-50 text-amber-800"}`}>{notice}</div>}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(28,39,74,.04)] sm:p-7">
            {tab === "hero" || tab === "about" || tab === "cta" || tab === "contact" ? <ObjectEditor key={tab} section={tab} values={content[tab]} fields={fields[tab]} onSave={(payload) => save(tab, payload)} saving={saving}/> : <ListEditor key={tab} section={tab} data={content[tab]} fields={listFields[tab]} onReload={load} onSectionSave={(payload) => save(tab, payload)}/>}
          </section>
          <p className="mt-5 text-center text-[11px] text-slate-400">Nội dung được lưu qua API của dự án · Dữ liệu tiếng Anh trống sẽ hiển thị bản tiếng Việt.</p>
        </div>
      </main>
    </div>
  );
}

function ValueField({ field, value, onChange, lang }: { field: Field; value: string; onChange: (value: string) => void; lang: "vi" | "en" }) {
  const label = lang === "vi" ? field.label : field.enLabel || field.label;
  const base = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";
  return <label className="block min-w-0"><span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}</span>{field.type === "textarea" ? <textarea rows={4} className={base} value={value} onChange={(e) => onChange(e.target.value)} /> : <input className={base} value={value} onChange={(e) => onChange(e.target.value)} />}</label>;
}

function ObjectEditor({ section, values, fields: config, onSave, saving }: { section: string; values: object; fields: Field[]; onSave: (payload: Record<string, unknown>) => Promise<void>; saving: boolean }) {
  const [form, setForm] = useState<Record<string, string>>({});
  useEffect(() => { setForm(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value ?? "")]))); }, [values]);
  return <form onSubmit={(e) => { e.preventDefault(); void onSave(form); }}>
    <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4"><div><h3 className="font-bold text-[#20294f]">Nội dung song ngữ</h3><p className="mt-1 text-xs text-slate-500">Nhập hai ngôn ngữ trong cùng một màn hình.</p></div><div className="hidden grid-cols-2 gap-2 text-center text-[10px] font-bold uppercase tracking-wide sm:grid"><span className="rounded-md bg-rose-50 px-3 py-2 text-rose-700">Tiếng Việt</span><span className="rounded-md bg-sky-50 px-3 py-2 text-sky-700">English</span></div></div>
    <div className="space-y-5">{config.map((field) => <div key={field.key} className="grid gap-3 md:grid-cols-2">{field.shared ? <div className="md:col-span-2"><ValueField field={field} lang="vi" value={form[field.key] ?? ""} onChange={(value) => setForm({ ...form, [field.key]: value })}/><p className="mt-1 text-[10px] text-slate-400">Dùng chung cho cả hai ngôn ngữ</p></div> : <><ValueField field={field} lang="vi" value={form[field.key] ?? ""} onChange={(value) => setForm({ ...form, [field.key]: value })}/><ValueField field={field} lang="en" value={form[field.enKey!] ?? ""} onChange={(value) => setForm({ ...form, [field.enKey!]: value })}/></>}</div>)}</div>
    <div className="mt-7 flex justify-end border-t border-slate-100 pt-5"><button disabled={saving} className="rounded-lg bg-[#354a9c] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#293c88] disabled:opacity-60" type="submit">{saving ? "Đang lưu…" : "Lưu thay đổi"}</button></div>
  </form>;
}

function ListEditor({ section, data, fields: config, onReload, onSectionSave }: { section: ListSectionKey; data: SiteContent[ListSectionKey]; fields: Field[]; onReload: () => Promise<void>; onSectionSave: (payload: Record<string, unknown>) => Promise<void> }) {
  const [title, setTitle] = useState(data.title);
  const [titleEn, setTitleEn] = useState(data.titleEn ?? "");
  const [drafts, setDrafts] = useState<Record<string, Record<string, string>>>({});
  const [create, setCreate] = useState<Record<string, string>>({});
  const [working, setWorking] = useState(false);
  useEffect(() => {
    setTitle(data.title); setTitleEn(data.titleEn ?? "");
    setDrafts(Object.fromEntries(data.items.map((item) => [item.id, Object.fromEntries(config.map((field) => [field.key, valueOf((item as unknown as Record<string, unknown>)[field.key], field.array)]).concat(config.filter((field) => field.enKey).map((field) => [field.enKey!, valueOf((item as unknown as Record<string, unknown>)[field.enKey!], field.array)])))])));
    setCreate(Object.fromEntries(config.flatMap((field) => [[field.key, ""], ...(field.enKey ? [[field.enKey, ""]] : [])])));
  }, [data, config]);
  const setValue = (id: string, key: string, value: string) => setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], [key]: value } }));
  const payloadForApi = (values: Record<string, string>) => Object.fromEntries(config.flatMap((field) => [[field.key, field.array ? values[field.key].split("\n").filter(Boolean) : values[field.key] ?? ""], ...(field.enKey ? [[field.enKey, field.array ? (values[field.enKey] ?? "").split("\n").filter(Boolean) : values[field.enKey] ?? ""]] : [])]));
  async function perform(action: () => Promise<unknown>) { setWorking(true); try { await action(); await onReload(); } finally { setWorking(false); } }
  return <div className="space-y-6">
    <div className="grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-2"><ValueField field={{ key: "title", label: "Tiêu đề section", enLabel: "Section title" }} lang="vi" value={title} onChange={setTitle}/><ValueField field={{ key: "title", label: "Tiêu đề section", enLabel: "Section title" }} lang="en" value={titleEn} onChange={setTitleEn}/><div className="md:col-span-2 flex justify-end"><button className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100" onClick={(e) => { e.preventDefault(); void onSectionSave({ title, titleEn }); }}>Lưu tiêu đề section</button></div></div>
    {data.items.map((item, index) => <article key={item.id} className="rounded-xl border border-slate-200 p-4 sm:p-5"><div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-700">{index + 1}</span><h3 className="text-sm font-bold text-slate-700">Mục nội dung</h3></div><button disabled={working} onClick={() => void perform(() => removeItem(section, item.id))} className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50">Xóa mục</button></div><div className="grid gap-4 md:grid-cols-2">{config.map((field) => field.shared ? <div className="md:col-span-2" key={field.key}><ValueField field={field} lang="vi" value={drafts[item.id]?.[field.key] ?? ""} onChange={(value) => setValue(item.id, field.key, value)}/></div> : <div key={field.key}><ValueField field={field} lang="vi" value={drafts[item.id]?.[field.key] ?? ""} onChange={(value) => setValue(item.id, field.key, value)}/><div className="mt-3"><ValueField field={field} lang="en" value={drafts[item.id]?.[field.enKey!] ?? ""} onChange={(value) => setValue(item.id, field.enKey!, value)}/></div></div>)}</div><div className="mt-4 flex justify-end"><button disabled={working} onClick={() => void perform(() => updateItem(section, item.id, payloadForApi(drafts[item.id] ?? {})))} className="rounded-lg bg-[#354a9c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#293c88] disabled:opacity-50">Lưu mục</button></div></article>)}
    <article className="rounded-xl border border-dashed border-indigo-300 bg-indigo-50/40 p-4 sm:p-5"><h3 className="mb-4 text-sm font-bold text-[#20294f]">+ Thêm mục mới</h3><div className="grid gap-4 md:grid-cols-2">{config.map((field) => field.shared ? <div className="md:col-span-2" key={field.key}><ValueField field={field} lang="vi" value={create[field.key] ?? ""} onChange={(value) => setCreate({ ...create, [field.key]: value })}/></div> : <div key={field.key}><ValueField field={field} lang="vi" value={create[field.key] ?? ""} onChange={(value) => setCreate({ ...create, [field.key]: value })}/><div className="mt-3"><ValueField field={field} lang="en" value={create[field.enKey!] ?? ""} onChange={(value) => setCreate({ ...create, [field.enKey!]: value })}/></div></div>)}</div><div className="mt-4 flex justify-end"><button disabled={working} onClick={() => void perform(async () => { await addItem(section, payloadForApi(create)); setCreate(Object.fromEntries(config.flatMap((field) => [[field.key, ""], ...(field.enKey ? [[field.enKey, ""]] : [])]))); })} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50">Thêm mục</button></div></article>
  </div>;
}

function valueOf(value: unknown, array?: boolean) { return array && Array.isArray(value) ? value.join("\n") : String(value ?? ""); }
