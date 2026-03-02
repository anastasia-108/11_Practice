import { sessions } from '../sessions';
import * as usersApi from '../api';
import { ROLE } from '../constants';

export const fetchUsers = async (userSession) => {
	const accessRole = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRole)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data, error } = await usersApi.getAllUsers();

	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	return {
		error: null,
		res: data.map((user) => ({
			id: user.id,
			login: user.login,
			roleId: user.role_id,
			registredAt: user.registred_at,
		})),
	};
};
