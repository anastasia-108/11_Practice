import { USER_TYPE } from './../user';

const initialUserState = {
	wasLogout: false,
};

export const appReducer = (state = initialUserState, action) => {
	switch (action.type) {
		case USER_TYPE.LOGOUT:
			return {
				...state,
				wasLogout: !state.wasLogout,
			};
		default:
			return state;
	}
};
