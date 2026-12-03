import { api, authHeaders } from "@/shared/lib/axios";

export const categoryAll = async (token) => {
  return await api.get(`/categories/all`, {
    headers: authHeaders(token),
  });
};
