import { sessions } from '../sessions';

export const logoutRequest = async (session) => {
	sessions.remove(session);
};
