import * as sessionsApi from '../../api';

export const addSession = async (hash, user) => {
	const { data, error } = await sessionsApi.createSession({
		hash,
		user,
	});

	if (error) {
		return {
			error: 'Ошибка при добавлении сессии',
			res: null,
		};
	}

	return {
		error: null,
		res: {
			id: data.id,
			hash: data.hash,
			user: data.user,
		},
	};
};
