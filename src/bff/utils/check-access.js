import { sessions } from '../../sessions';

export const checkAccess = async (hash, accessRole) => {
	const access = await sessions.access(hash, accessRole);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		};
	}
	return null;
};
