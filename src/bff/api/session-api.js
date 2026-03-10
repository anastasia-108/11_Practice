import { get, post, del } from '../http';

export const getSession = (hash) => get(`/sessions?hash=${hash}`);

export const getAllSessions = () => get('/sessions');

export const createSession = (data) => post('/sessions', data);

export const deleteSession = (sessionId) => del(`/sessions/${sessionId}`);
