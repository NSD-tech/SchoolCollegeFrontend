import apiClient from '../../services/apiClient';

export async function submitAdmissionEnquiry(payload) {
  const nameParts = (payload.studentName || '').trim().split(/\\s+/);
  const request = {
    firstName: nameParts.shift() || '',
    lastName: nameParts.join(' ') || null,
    fatherName: payload.parentName || null,
    email: payload.email,
    mobile: payload.mobile,
    courseName: payload.course,
  };
  const response = await apiClient.post('/Admission/CreateAdmission', request);
  return response.data;
}
