import apiClient from '../../services/apiClient';

export async function submitContactMessage(payload) {
  const response = await apiClient.post('/contact', payload);
  return response.data;
}
