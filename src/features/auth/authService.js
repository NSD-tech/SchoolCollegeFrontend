import apiClient from '../../services/apiClient';

export async function loginUser(credentials) {
  const response = await apiClient.post('/User/Login', credentials);
  const result = response.data;
  if (result?.accessToken) {
    localStorage.setItem('accessToken', result.accessToken);
    localStorage.setItem('user', JSON.stringify({
      id: result.id,
      firstName: result.firstName,
      lastName: result.lastName,
      email: result.email,
      role: result.role,
    }));
  }
  return result;
}

export async function registerUser(user) {
  const response = await apiClient.post('/User/CreateUser', user);
  return response.data;
}

export function logoutUser() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
}
