import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { seedContent } from './seed.js';
import type { SiteContent } from './types.js';

const dataDir = join(process.cwd(), 'data');
const dataFile = join(dataDir, 'content.json');

export class ContentStore {
  constructor() {
    this.ensureFile();
  }

  read(): SiteContent {
    this.ensureFile();
    const raw = readFileSync(dataFile, 'utf8');
    return JSON.parse(raw) as SiteContent;
  }

  write(content: SiteContent): SiteContent {
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }
    writeFileSync(dataFile, JSON.stringify(content, null, 2), 'utf8');
    return content;
  }

  private ensureFile() {
    if (!existsSync(dataFile)) {
      this.write(seedContent);
    }
  }
}
