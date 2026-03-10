import * as sessionsApi from '../../api';

export const removeSession = async (sessionId) => {
	const { error } = await sessionsApi.deleteSession(sessionId);
	if (error) {
		return {
			error: 'Не удалось удалить сессию',
			res: null,
		};
	}
	return {
		error: null,
		res: true,
	};
};


/* Не удаляется сессия при выходе. Нужно исправить */
