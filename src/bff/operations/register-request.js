import { generateDate } from '../utils';
import { ROLE } from '../constants';
import { sessions } from '../sessions';
import * as usersApi from '../api';


export const registerRequest = async ({ login, password }) => {
	const { data: existingUser, error } = await usersApi.getUserByLogin(login);

	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	if (existingUser.length) {
		return {
			error: 'Такой пользователь уже существует',
			res: null,
		};
	}

	const { data: newUser, error: postError } = await usersApi.createUser({
		login,
		password,
		registred_at: generateDate(),
		role_id: ROLE.READER,
	});

	if (postError) {
		return {
			error: 'Ошибка при регистрации',
			res: null,
		};
	}

	return {
		error: null,
		res: {
			id: newUser.id,
			login: newUser.login,
			roleId: newUser.role_id,
			registredAt: newUser.registred_at,
			session: sessions.create(newUser),
		},
	};
};
