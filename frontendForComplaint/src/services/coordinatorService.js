import api from './api';
import { ENDPOINTS } from './endpoints';

export const coordinatorService = {
  async login(credentials) {
    const response = await api.post(ENDPOINTS.COORDINATOR_LOGIN, credentials);
    return response.data;
  },

  async activate(data) {
    const response = await api.post(ENDPOINTS.COORDINATOR_ACTIVATE, data);
    return response.data;
  },

  async getMe() {
    const response = await api.get(ENDPOINTS.COORDINATOR_ME);
    return response.data;
  },

  async getGrievances(params = {}) {
    const response = await api.get(ENDPOINTS.COORDINATOR_GRIEVANCES, { params });
    return response.data;
  },

  async updateComplaintStatus(complaintId, statusData) {
    const payload = typeof statusData === 'string' ? { status: statusData } : statusData;
    const response = await api.patch(ENDPOINTS.COORDINATOR_UPDATE_STATUS(complaintId), payload);
    return response.data;
  },
};
