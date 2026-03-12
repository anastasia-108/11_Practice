import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';

export const updateUserRole = async (hash, userId, roleId) => {
	const accessRole = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await api.setUserRole(userId, roleId);
	if (error) {
		return { error: 'Не удалось обновить роль', res: null };
	}
	return {
		error: null,
		res: true,
	};
};
