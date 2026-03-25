import { DashboardData } from '../types';
import { mockDashboardData, simulateDelay } from '../api/mockData';

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    await simulateDelay(700);
    return {
      ...mockDashboardData,
      lastUpdated: new Date().toISOString(),
    };
  },

  async getStatCards() {
    await simulateDelay(400);
    return mockDashboardData.statCards;
  },

  async getTableData(tableId: string) {
    await simulateDelay(500);
    const table = mockDashboardData.tables.find((t) => t.id === tableId);
    if (!table) throw new Error(`Table ${tableId} not found`);
    return table;
  },
};
