import { api, authHeaders } from '@/shared/lib/axios';

export const shiftActive = (token) =>
  api.get('/shifts/active', { headers: authHeaders(token) });

export const shiftToday = (token) =>
  api.get('/shifts/today', { headers: authHeaders(token) });

export const shiftOpen = (token) =>
  api.post('/shifts/open', {}, { headers: authHeaders(token) });

export const shiftClose = (token, id) =>
  api.patch('/shifts/' + id + '/close', {}, { headers: authHeaders(token) });
