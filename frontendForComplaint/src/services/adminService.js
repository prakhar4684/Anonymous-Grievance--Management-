import api from './api';
import { ENDPOINTS } from './endpoints';

/**
 * Admin Authentication & Profile Services
 */
export const adminService = {
  /**
   * Register a new admin account
   * @param {{ name: string, email: string, password: string }} data 
   * @returns {Promise<{ message: string, token: string, admin: Object }>}
   */
  async register(data) {
    const response = await api.post(ENDPOINTS.ADMIN_REGISTER, data);
    return response.data;
  },

  /**
   * Login admin with email and password
   * @param {{ email: string, password: string }} credentials 
   * @returns {Promise<{ message: string, token: string, admin: Object }>}
   */
  async login(credentials) {
    const response = await api.post(ENDPOINTS.ADMIN_LOGIN, credentials);
    return response.data;
  },

  /**
   * Fetch current admin profile
   * @returns {Promise<Object>}
   */
  async getProfile() {
    const response = await api.get(ENDPOINTS.ADMIN_PROFILE);
    return response.data?.admin || response.data?.data || response.data;
  }
};
