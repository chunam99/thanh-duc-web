import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { readContentFile, writeContentFile } from "@/lib/content-file";
import type { ListSectionKey, SiteContent } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ segments?: string[] }> };
const listSections = new Set<ListSectionKey>(["services", "reasons", "team", "partners"]);
const objectSections = new Set(["hero", "about", "cta", "contact"]);

export async function GET(_request: Request, { params }: Context) {
  const { segments = [] } = await params;
  const content = await readContentFile();
  if (segments.length === 0) return NextResponse.json(content);
  if (segments.length === 1 && isSection(segments[0])) {
    return NextResponse.json(content[segments[0]]);
  }
  return NextResponse.json({ message: "Not found" }, { status: 404 });
}

export async function PUT(request: Request, { params }: Context) {
  const { segments = [] } = await params;
  const payload = await readPayload(request);
  if (!payload) return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  const content = await readContentFile();

  if (segments.length === 1 && isSection(segments[0])) {
    const key = segments[0];
    content[key] = { ...content[key], ...payload } as never;
    await writeContentFile(content);
    return NextResponse.json(content[key]);
  }

  if (segments.length === 3 && isListSection(segments[0]) && segments[1] === "items") {
    const [section, , id] = segments as [ListSectionKey, string, string];
    const index = content[section].items.findIndex((item) => item.id === id);
    if (index < 0) return NextResponse.json({ message: "Item not found" }, { status: 404 });
    content[section].items[index] = { ...content[section].items[index], ...payload, id } as never;
    await writeContentFile(content);
    return NextResponse.json(content[section].items[index]);
  }

  return NextResponse.json({ message: "Not found" }, { status: 404 });
}

export async function POST(request: Request, { params }: Context) {
  const { segments = [] } = await params;
  const payload = await readPayload(request);
  if (!payload) return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  if (segments.length !== 2 || !isListSection(segments[0]) || segments[1] !== "items") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const section = segments[0];
  const item = { id: randomUUID(), ...payload };
  const content = await readContentFile();
  content[section].items.push(item as never);
  await writeContentFile(content);
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(_request: Request, { params }: Context) {
  const { segments = [] } = await params;
  if (segments.length !== 3 || !isListSection(segments[0]) || segments[1] !== "items") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const [section, , id] = segments as [ListSectionKey, string, string];
  const content = await readContentFile();
  const exists = content[section].items.some((item) => item.id === id);
  if (!exists) return NextResponse.json({ message: "Item not found" }, { status: 404 });
  content[section].items = content[section].items.filter((item) => item.id !== id) as never;
  await writeContentFile(content);
  return NextResponse.json({ ok: true });
}

function isSection(value: string): value is keyof SiteContent {
  return objectSections.has(value) || isListSection(value);
}

function isListSection(value: string): value is ListSectionKey {
  return listSections.has(value as ListSectionKey);
}

async function readPayload(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const payload: unknown = await request.json();
    return payload && typeof payload === "object" && !Array.isArray(payload)
      ? (payload as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}
