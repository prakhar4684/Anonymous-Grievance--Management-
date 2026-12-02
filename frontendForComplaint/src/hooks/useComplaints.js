import { useState, useEffect, useCallback } from 'react';
import { organizationService } from '../services/organizationService';
import { complaintService } from '../services/complaintService';

export function useComplaints() {
  const [organizations, setOrganizations] = useState([]);
  const [pages, setPages] = useState([]);
  
  const [selectedOrgId, setSelectedOrgId] = useState('');
  const [selectedPageId, setSelectedPageId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState([]); // Array of File objects
  
  const [isLoadingOrgs, setIsLoadingOrgs] = useState(false);
  const [isLoadingPages, setIsLoadingPages] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);

  // Fetch all organizations on mount
  useEffect(() => {
    let isMounted = true;
    async function loadOrganizations() {
      setIsLoadingOrgs(true);
      setError(null);
      try {
        const orgsData = await organizationService.getOrganizations();
        if (isMounted) {
          const list = Array.isArray(orgsData) ? orgsData : (orgsData?.organizations || []);
          setOrganizations(list);
          // Auto select if only one organization
          if (list.length === 1) {
            setSelectedOrgId(list[0]._id || list[0].organizationId || list[0].id);
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load organizations.');
        }
      } finally {
        if (isMounted) setIsLoadingOrgs(false);
      }
    }
    loadOrganizations();
    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch active pages when organization changes
  useEffect(() => {
    let isMounted = true;
    async function loadPages() {
      if (!selectedOrgId) {
        setPages([]);
        setSelectedPageId('');
        return;
      }
      setIsLoadingPages(true);
      setError(null);
      try {
        const pagesData = await organizationService.getPages(selectedOrgId);
        if (isMounted) {
          const list = Array.isArray(pagesData) ? pagesData : (pagesData?.pages || []);
          // Filter only active pages if isActive property exists
          const activeList = list.filter((p) => p.isActive === undefined || p.isActive === true);
          setPages(activeList);
          setSelectedPageId('');
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load department pages.');
        }
      } finally {
        if (isMounted) setIsLoadingPages(false);
      }
    }
    loadPages();
    return () => {
      isMounted = false;
    };
  }, [selectedOrgId]);

  // Handle adding new files
  const addAttachments = useCallback((newFiles) => {
    setAttachments((prev) => [...prev, ...newFiles]);
  }, []);

  // Handle removing a specific file by index
  const removeAttachment = useCallback((index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // Submit complaint
  const submitComplaint = async () => {
    setError(null);

    // Validation
    if (!selectedOrgId) {
      setError('Please select an organization.');
      return false;
    }
    if (!selectedPageId) {
      setError('Please select a department / issue category page.');
      return false;
    }
    if (!title.trim()) {
      setError('Please enter a brief complaint title.');
      return false;
    }
    if (!description.trim()) {
      setError('Please describe your concern or grievance in detail.');
      return false;
    }

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('organizationId', selectedOrgId);
      formData.append('pageId', selectedPageId);
      formData.append('title', title.trim());
      formData.append('description', description.trim());

      // Append multiple attachments under the exact key 'attachments'
      attachments.forEach((file) => {
        formData.append('attachments', file);
      });

      const response = await complaintService.createComplaint(
        formData,
        (percent) => setUploadProgress(percent)
      );

      setSuccessData(response);
      return response;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint. Please check your details and try again.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSelectedOrgId('');
    setSelectedPageId('');
    setTitle('');
    setDescription('');
    setAttachments([]);
    setError(null);
    setSuccessData(null);
    setUploadProgress(0);
  };

  return {
    organizations,
    pages,
    selectedOrgId,
    setSelectedOrgId,
    selectedPageId,
    setSelectedPageId,
    title,
    setTitle,
    description,
    setDescription,
    attachments,
    addAttachments,
    removeAttachment,
    isLoadingOrgs,
    isLoadingPages,
    isSubmitting,
    uploadProgress,
    error,
    setError,
    successData,
    submitComplaint,
    resetForm,
  };
}
