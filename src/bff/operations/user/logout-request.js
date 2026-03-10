import { sessions } from '../../sessions';

export const logoutRequest = async (userHash) => {
	if (!userHash) {
		return false;
	}
	return await sessions.remove(userHash);
};
