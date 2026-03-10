import * as api from '../../api';
import { ROLE } from '../../constants';
import { sessions } from '../../sessions';

export const removeUser = async (hash, userId) => {
	const accessRole = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}

	const { error } = await api.deleteUser(userId);
	if (error) {
		return {
			error: 'Не удалось удалить пользователя',
			res: null,
		};
	}
	return {
		error: null,
		res: true,
	};
};
