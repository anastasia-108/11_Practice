import { sessions } from '../sessions';
import * as rolesApi from '../api';
import { ROLE } from '../constants';

export const fetchRoles = async (userSession) => {
	const accessRole = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRole)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data: roles, error } = await rolesApi.getRoles();

	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	return {
		error: null,
		res: roles,
	};
};
