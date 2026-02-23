import { get } from '../http';
import { sessions } from '../sessions';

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
