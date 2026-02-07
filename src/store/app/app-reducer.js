import { USER_TYPE } from '../user/user-types';

const initialState = {
	wasLogout: false,
};

export const appReducer = (state = initialState, action) => {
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
