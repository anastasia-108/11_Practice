import { sessions } from '../../sessions';
import * as api from '../../api';
import { ROLE } from '../../constants';

export const fetchRoles = async (hash) => {
	const accessRole = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data: roles, error } = await api.getRoles();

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
