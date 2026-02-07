import { get, post } from './http';
import { generateDate } from '../utils';
import { ROLE } from '../constants';
import { sessions } from './sessions';

export const authorizeRequest = async (authLogin, authPassword) => {
	const { data: users, error } = await get(
		`/users?login=${authLogin}&password=${authPassword}`,
	);

	if (error) {
		return {
			error: 'Сервер недоcтупен',
			res: null,
		};
	}

	if (!users.length) {
		return {
			error: 'Неверный логин или пароль',
			res: null,
		};
	}

	const user = users[0];

	return {
		error: null,
		res: {
			id: user.id,
			login: user.login,
			role_id: user.role_id,
			session: sessions.create(user),
		},
	};
};

export const registerRequest = async (regLogin, regPassword) => {
	const { data: users, error } = await get('/users');

	if (error) {
		return {
			error: 'Сервер недоступен',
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
			id: addUser.id,
			login: addUser.login,
			role_id: addUser.role_id,
			session: sessions.create(addUser),
		},
	};
};

export const logoutRequest = (session) => {
	sessions.remove(session);
};
