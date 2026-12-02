import api from './api';
import { ENDPOINTS } from './endpoints';

export const organizationService = {
  /**
   * Fetch all active organizations (Public for submit complaint dropdown)
   * @returns {Promise<Array>} List of institutes
   */
  async getOrganizations() {
    const response = await api.get(ENDPOINTS.PUBLIC_ORGANIZATIONS);
    return response.data?.organizations || [];
  },

  /**
   * Dynamically fetch departments for a selected institute (Public)
   * @param {string} organizationId
   * @returns {Promise<Array>} List of departments
   */
  async getDepartmentsByInstitute(organizationId) {
    if (!organizationId) return [];
    const response = await api.get(ENDPOINTS.PUBLIC_DEPARTMENTS(organizationId));
    return response.data?.departments || response.data?.pages || [];
  },

  async getPages(organizationId) {
    return this.getDepartmentsByInstitute(organizationId);
  },
};
