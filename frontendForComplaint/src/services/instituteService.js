import api from './api';
import { ENDPOINTS } from './endpoints';

export const instituteService = {
  async register(data) {
    const response = await api.post(ENDPOINTS.INSTITUTE_REGISTER, data);
    return response.data;
  },

  async login(credentials) {
    const response = await api.post(ENDPOINTS.INSTITUTE_LOGIN, credentials);
    return response.data;
  },

  async getMe() {
    const response = await api.get(ENDPOINTS.INSTITUTE_ME);
    return response.data;
  },

  async getDepartments() {
    const response = await api.get(ENDPOINTS.INSTITUTE_DEPARTMENTS);
    return response.data?.departments || [];
  },

  async createDepartment(data) {
    const response = await api.post(ENDPOINTS.INSTITUTE_CREATE_DEPARTMENT, data);
    return response.data;
  },

  async deleteDepartment(departmentId) {
    const response = await api.delete(ENDPOINTS.INSTITUTE_DELETE_DEPARTMENT(departmentId));
    return response.data;
  },

  async getCoordinators() {
    const response = await api.get(ENDPOINTS.INSTITUTE_COORDINATORS);
    return response.data?.coordinators || [];
  },

  async createCoordinator(data) {
    const response = await api.post(ENDPOINTS.INSTITUTE_CREATE_COORDINATOR, data);
    return response.data;
  },

  async updateCoordinator(coordinatorId, data) {
    const response = await api.patch(ENDPOINTS.INSTITUTE_UPDATE_COORDINATOR(coordinatorId), data);
    return response.data;
  },

  async getCoordinatorDashboard(coordinatorId) {
    const response = await api.get(ENDPOINTS.INSTITUTE_COORDINATOR_DASHBOARD(coordinatorId));
    return response.data;
  },

  async getGrievances(params = {}) {
    const response = await api.get(ENDPOINTS.INSTITUTE_GRIEVANCES, { params });
    return response.data?.complaints || [];
  },

  async assignGrievance(complaintId, coordinatorId) {
    const response = await api.patch(ENDPOINTS.INSTITUTE_ASSIGN_GRIEVANCE(complaintId), { coordinatorId });
    return response.data;
  },
};
