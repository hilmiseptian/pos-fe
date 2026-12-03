import * as api from './api';
import { extractList } from '@/lib/apiService';

export const branchService = {
  async getAll(token) {
    const response = await api.branchList(token);
    return extractList(response);
  },
};
