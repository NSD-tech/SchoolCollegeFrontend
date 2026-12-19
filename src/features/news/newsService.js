import apiClient from '../../services/apiClient';

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  return payload?.data || payload?.Data || payload?.items || payload?.Items || [];
}

export async function getNewsEvents(params = {}) {
  const response = await apiClient.get('/NewsEvent/GetAllNewsEvents', {
    params: { PageNumber: 1, PageSize: 50, IsPublished: true, IsActive: true, ...params },
  });
  return unwrapList(response.data);
}

export async function getAdminNewsEvents() {
  const response = await apiClient.get('/NewsEvent/GetAllNewsEvents', {
    params: { PageNumber: 1, PageSize: 100 },
  });
  return unwrapList(response.data);
}

export async function uploadNewsEventImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await apiClient.post('/NewsEvent/UploadImage', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function createNewsEvent(payload) {
  const response = await apiClient.post('/NewsEvent/CreateNewsEvent', payload);
  return response.data;
}

export async function updateNewsEvent(payload) {
  const response = await apiClient.put('/NewsEvent/UpdateNewsEvent', payload);
  return response.data;
}

export async function deleteNewsEvent(id) {
  const response = await apiClient.delete(`/NewsEvent/${id}`);
  return response.data;
}
