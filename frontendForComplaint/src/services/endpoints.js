/**
 * Centralized API Endpoints Directory
 */

export const ENDPOINTS = {
  // ==========================================
  // PUBLIC ENDPOINTS (ANONYMOUS GRIEVANCE SUBMISSION)
  // ==========================================
  PUBLIC_ORGANIZATIONS: '/organizations',
  PUBLIC_DEPARTMENTS: (orgId) => `/organizations/${orgId}/departments`,
  CREATE_COMPLAINT: '/complaints/create',
  COMPLAINT_BY_ID: (id) => `/complaints/${id}`,

  // ==========================================
  // INSTITUTE WORKSPACE (ROLE: INSTITUTE)
  // ==========================================
  INSTITUTE_REGISTER: '/institute/register',
  INSTITUTE_LOGIN: '/institute/login',
  INSTITUTE_ME: '/institute/me',
  INSTITUTE_DEPARTMENTS: '/institute/departments',
  INSTITUTE_CREATE_DEPARTMENT: '/institute/departments',
  INSTITUTE_DELETE_DEPARTMENT: (id) => `/institute/departments/${id}`,
  INSTITUTE_COORDINATORS: '/institute/coordinators',
  INSTITUTE_CREATE_COORDINATOR: '/institute/coordinators',
  INSTITUTE_UPDATE_COORDINATOR: (id) => `/institute/coordinators/${id}`,
  INSTITUTE_COORDINATOR_DASHBOARD: (id) => `/institute/coordinators/${id}/dashboard`,
  INSTITUTE_GRIEVANCES: '/institute/grievances',
  INSTITUTE_ASSIGN_GRIEVANCE: (id) => `/institute/grievances/${id}/assign`,

  // ==========================================
  // COORDINATOR WORKSPACE (ROLE: COORDINATOR)
  // ==========================================
  COORDINATOR_LOGIN: '/coordinator/login',
  COORDINATOR_ACTIVATE: '/coordinator/activate',
  COORDINATOR_ME: '/coordinator/me',
  COORDINATOR_GRIEVANCES: '/coordinator/grievances',
  COORDINATOR_UPDATE_STATUS: (id) => `/coordinator/grievances/${id}/status`,

  // Compatibility aliases
  ORGANIZATIONS: '/organizations',
  PAGES_BY_ORG: (orgId) => `/organizations/${orgId}/departments`,
  UPDATE_COMPLAINT_STATUS: (id) => `/coordinator/grievances/${id}/status`,
};
