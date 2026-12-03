import * as api from './api';
import { extractList } from '@/lib/apiService';

export const categoryService = {
  async getAll(token) {
    const response = await api.categoryAll(token);
    return extractList(response);
  },
};
