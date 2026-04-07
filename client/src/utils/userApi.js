import axios from 'axios';
import { ServerURL } from '../App';

// Fetch the current logged-in user
export const getCurrentUser = async () => {
  try {
    const response = await axios.get(ServerURL + '/api/user/current-user', {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
