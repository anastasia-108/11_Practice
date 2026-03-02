import { sessions } from '../sessions';

export const logoutRequest = async (userSession) => {
	sessions.remove(userSession);
};
