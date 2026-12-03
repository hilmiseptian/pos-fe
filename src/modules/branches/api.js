import { api, authHeaders } from "@/shared/lib/axios";

export const branchList = async (token) => {
  return await api.get(`/branches`, {
    headers: authHeaders(token),
  });
};
