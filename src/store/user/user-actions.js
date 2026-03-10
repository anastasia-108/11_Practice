import { USER_TYPE } from './user-types';

export const setUser = (user) => ({
	type: USER_TYPE.SET_USER,
	payload: user,
});

export const logoutUser = (sessionHash) => ({
	type: USER_TYPE.LOGOUT,
});
