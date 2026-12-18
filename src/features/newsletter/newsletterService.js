import apiClient from '../../services/apiClient';

export async function subscribeNewsletter(email) {
  const response = await apiClient.post('/Newsletter/Subscribe', { email });
  return response.data;
}
