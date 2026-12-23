import Dexie, { Table } from 'dexie';
import type { Portfolio, MediaAsset, EditorHistoryEntry, LocalContactSubmission, DesignPreset } from '@/types';

export class PortfolioDB extends Dexie {
  portfolios!: Table<Portfolio, string>;
  media!: Table<MediaAsset, string>;
  history!: Table<EditorHistoryEntry, string>;
  contacts!: Table<LocalContactSubmission, string>;
  presets!: Table<DesignPreset, string>;

  constructor() {
    super('portfoliopro-db');
    this.version(1).stores({
      portfolios: 'id, slug, updatedAt',
      media: 'id, name, category, createdAt',
      history: 'id, portfolioId, timestamp',
      contacts: 'id, portfolioId, createdAt',
      presets: 'id, name',
    });
  }
}

export const db = new PortfolioDB();
