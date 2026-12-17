import apiClient from '../../services/apiClient';

export async function submitAdmissionEnquiry(payload) {
  const response = await apiClient.post('/admission-enquiries', payload);
  return response.data;
}
