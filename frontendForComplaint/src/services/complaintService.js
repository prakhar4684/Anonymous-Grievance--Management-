import api from './api';
import { ENDPOINTS } from './endpoints';

/**
 * Complaint API Services
 */
export const complaintService = {
  /**
   * Submit an anonymous complaint with multipart form data
   * @param {FormData} formData - Contains organizationId, pageId, title, description, attachments
   * @param {Function} [onUploadProgress] - Axios upload progress callback
   * @returns {Promise<Object>} Backend response with created complaint details
   */
  async createComplaint(formData, onUploadProgress) {
    const response = await api.post(ENDPOINTS.CREATE_COMPLAINT, formData, {
      onUploadProgress: (progressEvent) => {
        if (onUploadProgress && progressEvent.total) {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onUploadProgress(percentCompleted);
        }
      }
    });

    return response.data;
  },

  /**
   * Get single complaint by ID
   * @param {string} id 
   * @returns {Promise<Object>}
   */
  async getComplaintById(id) {
    const response = await api.get(ENDPOINTS.COMPLAINT_BY_ID(id));
    return response.data?.complaint || response.data;
  }
};
