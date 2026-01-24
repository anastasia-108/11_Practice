import { get, post } from './http';
import { generateDate } from './../utils';
import { ROLES } from './../constants';
import { createSession } from './create-session';

export const authorize = async (authLogin, authPassword) => {
	const { data: users, error } = await get('/users');

	if (error) {
		return {
			error: 'Сервер недотупен',
			res: null,
		};
	}

	const user = users.find(({ login }) => login === authLogin);

	if (!user) {
		return {
			error: 'Такой пользователь не найден',
			res: null,
		};
	}

	if (authPassword !== user.password) {
		return {
			error: 'Неверный пароль',
			res: null,
		};
	}

	return {
		error: null,
		res: createSession(user),
	};
};

export const register = async (regLogin, regPassword) => {
	const { data: users, error } = await get('/users');

	if (error) {
		return {
			error: 'Сервер недотупен',
			res: null,
		};
	}

	const user = users.find(({ login }) => login === regLogin);

	if (user) {
		return {
			error: 'Такой пользователь уже существует',
			res: null,
		};
	}

	const { data: addUser, error: postError } = await post('/users', {
		login: regLogin,
		password: regPassword,
		registred_at: generateDate(),
		role_id: ROLES.READER,
	});

	if (postError) {
		return {
			error: 'Ошибка при регистрации',
			res: null,
		};
	}


	return {
		error: null,
		res: createSession(addUser),
	};
};
