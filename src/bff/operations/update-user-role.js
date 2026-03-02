import * as usersApi from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const updateUserRole = async (userSession, userId, roleId) => {
	const accessRole = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRole)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await usersApi.setUserRole(userId, roleId);
	if (error) return { error: 'Не удалось обновить роль', res: null };
	return {
		error: null,
		res: true,
	};
};
