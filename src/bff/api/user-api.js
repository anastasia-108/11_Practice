import { get, post, patch, del } from '../http';

export const getAllUsers = () => get('/users');

export const getUserByLogin = (login) => get(`/users?login=${login}`);

export const createUser = (data) => post('/users', data);

export const setUserRole = (id, roleId) => patch(`/users/${id}`, { role_id: roleId });

export const deleteUser = (id) => del(`/users/${id}`);
