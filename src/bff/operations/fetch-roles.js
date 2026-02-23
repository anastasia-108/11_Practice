import { get, post } from '../http';
import { generateDate } from '../../utils';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const fetchRoles = async (userSession) => {

	const user = users.find(({ login }) => login === regLogin);

	if (!checkAccess(userSession)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data: roles, error } = await get('/roles');

	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	return {
		error: null,
		res: roles,
	};
};
