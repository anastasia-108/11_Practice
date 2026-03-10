import * as api from '../../api';

export const fetchUser = async (login) => {
	const { data, error } = await api.getUserByLogin(login);
	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}
	if (!data.length) {
		return {
			error: 'Пользователь не найден',
			res: null,
		};
	}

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
