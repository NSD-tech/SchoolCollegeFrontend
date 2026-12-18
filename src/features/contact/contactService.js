import apiClient from '../../services/apiClient';

export async function submitContactMessage(payload) {
  const request = {
    fullName: payload.name,
    email: payload.email,
    mobile: payload.phone || null,
    subject: payload.subject,
    message: payload.message,
  };
  const response = await apiClient.post('/Contact/CreateContact', request);
  return response.data;
}
