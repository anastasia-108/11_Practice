import * as usersApi from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const removeUser = async (userSession, userId) => {
	const accessRole = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRole)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await usersApi.deleteUser(userId);
	if (error) return { error: 'Не удалось удалить пользователя', res: null };
	return {
		error: null,
		res: true,
	};
};
