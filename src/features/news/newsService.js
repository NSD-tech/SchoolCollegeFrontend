import apiClient from '../../services/apiClient';

export async function getNewsEvents(params = {}) {
  const response = await apiClient.get('/NewsEvent/GetAllNewsEvents', {
    params: {
      PageNumber: 1,
      PageSize: 50,
      IsPublished: true,
      IsActive: true,
      ...params,
    },
  });

  const payload = response.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.Data)) return payload.Data;
  if (Array.isArray(payload?.Items)) return payload.Items;
  return [];
}
