import { sessions } from '../../sessions';
import * as api from '../../api';
import { ROLE } from '../../constants';

export const fetchUsers = async (hash) => {
	const accessRole = [ROLE.ADMIN];

const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { data, error } = await api.getAllUsers();

	if (error) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	return {
		error: null,
		res: data.map((user) => ({
			id: user.id,
			login: user.login,
			roleId: user.role_id,
			registredAt: user.registred_at,
		})),
	};
};
