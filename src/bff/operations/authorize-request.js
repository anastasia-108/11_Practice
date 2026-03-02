import { sessions } from '../sessions';
import * as usersApi from '../api';

export const authorizeRequest = async ({ login, password }) => {
	const { data: user, error } = await usersApi.getUserByLogin(login);
	const authPassword = password;

	if (error) {
		return {
			error: 'Сервер недоcтупен',
			res: null,
		};
	}

	if (user[0].length === 0) {
		return {
			error: 'Пользователь не найден',
			res: null,
		};
	}

	if (user[0].password !== authPassword) {
		return {
			error: 'Неверный пароль',
			res: null,
		};
	}

	return {
		error: null,
		res: {
			id: user[0].id,
			login: user[0].login,
			roleId: user[0].role_id,
			registredAt: user[0].registred_at,
			session: sessions.create(user[0]),
		},
	};
};
