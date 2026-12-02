import api from './api';
import { ENDPOINTS } from './endpoints';

/**
 * Public Overall Dashboard API Service
 */
export const dashboardService = {
  /**
   * Fetch public platform-wide statistics, coordinator breakdown, and page breakdown
   * @returns {Promise<{ message: string, statistics: Object, coordinators: Array, pages: Array }>}
   */
  async getOverallDashboard() {
    const response = await api.get(ENDPOINTS.OVERALL_DASHBOARD);
    return response.data;
  }
};
