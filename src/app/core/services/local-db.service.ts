import { Injectable } from '@angular/core';
import { DashboardResponse, StoredUser } from '../models/dashboard.model';

const PouchDB = require('pouchdb');

@Injectable({
  providedIn: 'root',
})
export class LocalDbService {
  private readonly db = new PouchDB.default('aem_local_db');
  private readonly dashboardDocId = 'dashboard_overview';

  async saveUser(user: StoredUser): Promise<void> {
    try {
      const existing = await this.db.get(user.username);
      await this.db.put({ ...existing, ...user });
    } catch {
      await this.db.put({ _id: user.username, ...user });
    }
  }

  async findUser(username: string): Promise<StoredUser | null> {
    try {
      return await this.db.get(username);
    } catch {
      return null;
    }
  }

  async saveDashboardOverview(data: DashboardResponse): Promise<void> {
    try {
      const existing = await this.db.get(this.dashboardDocId);
      await this.db.put({
        ...existing,
        _id: this.dashboardDocId,
        data,
        updatedAt: new Date().toISOString(),
      });
    } catch {
      await this.db.put({
        _id: this.dashboardDocId,
        data,
        updatedAt: new Date().toISOString(),
      });
    }
  }

  async getDashboardOverview(): Promise<DashboardResponse | null> {
    try {
      const doc = await this.db.get(this.dashboardDocId);
      return doc.data ?? null;
    } catch {
      return null;
    }
  }
}
