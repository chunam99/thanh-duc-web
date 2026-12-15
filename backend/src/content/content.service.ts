import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ContentStore } from './content.store.js';
import {
  LIST_SECTIONS,
  OBJECT_SECTIONS,
  type ListSectionKey,
  type SectionKey,
  type SiteContent,
} from './types.js';

const LIST_KEYS = new Set<string>(LIST_SECTIONS);
const OBJECT_KEYS = new Set<string>(OBJECT_SECTIONS);

@Injectable()
export class ContentService {
  constructor(private readonly store: ContentStore) {}

  getAll(): SiteContent {
    return this.store.read();
  }

  getSection(section: string) {
    const content = this.store.read();
    this.assertSection(section);
    return content[section as SectionKey];
  }

  updateSection(section: string, payload: Record<string, unknown>) {
    const content = this.store.read();
    this.assertSection(section);
    const key = section as SectionKey;
    content[key] = {
      ...content[key],
      ...payload,
    } as never;
    this.store.write(content);
    return content[key];
  }

  addItem(section: string, payload: Record<string, unknown>) {
    this.assertListSection(section);
    const content = this.store.read();
    const key = section as ListSectionKey;
    const item = { id: randomUUID(), ...payload };
    content[key].items.push(item as never);
    this.store.write(content);
    return item;
  }

  updateItem(section: string, id: string, payload: Record<string, unknown>) {
    this.assertListSection(section);
    const content = this.store.read();
    const key = section as ListSectionKey;
    const index = content[key].items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Không tìm thấy mục ${id}`);
    }
    content[key].items[index] = {
      ...content[key].items[index],
      ...payload,
      id,
    } as never;
    this.store.write(content);
    return content[key].items[index];
  }

  removeItem(section: string, id: string) {
    this.assertListSection(section);
    const content = this.store.read();
    const key = section as ListSectionKey;
    const exists = content[key].items.some((item) => item.id === id);
    if (!exists) {
      throw new NotFoundException(`Không tìm thấy mục ${id}`);
    }
    content[key].items = content[key].items.filter((item) => item.id !== id) as never;
    this.store.write(content);
    return { ok: true };
  }

  private assertSection(section: string): asserts section is SectionKey {
    if (!OBJECT_KEYS.has(section) && !LIST_KEYS.has(section)) {
      throw new BadRequestException(`Section không hợp lệ: ${section}`);
    }
  }

  private assertListSection(section: string): asserts section is ListSectionKey {
    if (!LIST_KEYS.has(section)) {
      throw new BadRequestException(
        `Section ${section} không hỗ trợ thêm/xóa mục`,
      );
    }
  }
}
