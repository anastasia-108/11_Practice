import * as usersApi from '../api';

export const getUser = async (login) => {
	const { data, error } = await usersApi.getUserByLogin(login);
	if (error) return { error: 'Сервер недоступен', res: null };
	if (!data.length) return { error: 'Пользователь не найден', res: null };

	const user = data[0];

	return {
		error: null,
		res: {
			id: user.id,
			login: user.login,
			roleId: user.role_id,
			registredAt: user.registred_at,
		},
	};
};
