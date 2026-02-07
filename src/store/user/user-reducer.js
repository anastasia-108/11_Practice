import { ROLE } from './../../constants';
import { USER_TYPE } from './user-types';

const initialUserState = {
	id: null,
	login: null,
	role_id: ROLE.GUEST,
	session: null,
};

export const userReducer = (state = initialUserState, action) => {
	switch (action.type) {
		case USER_TYPE.SET_USER:
			return {
				...state,
				...action.payload,
			};
		case USER_TYPE.LOGOUT:
			return initialUserState;
		default:
			return state;
	}
};
