import * as sessionsApi from '../../api';

export const fetchSession = async (hash) => {
	if (!hash) {
		return {
			error: 'Сессия не найдена',
			res: null,
		};
	}
	const { data, error } = await sessionsApi.getSession(hash);

	if (error || !data || data.lenght === 0 || !hash) {
		return {
			error: 'Сессия не найдена',
			res: null,
		};
	}

	const session = data[0];

	return {
		error: null,
		res: {
			id: session.id,
			hash: session.hash,
			user: session.user,
		},
	};
};
