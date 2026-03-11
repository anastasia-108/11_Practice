import { USER_TYPE } from '../user/user-types';
import { APP_TYPE } from './app-types';

const initialState = {
	wasLogout: false,
	modal: {
		isOpen: false,
		text: '',
		onConfirm: () => {},
		onCancel: () => {},
	},
};

export const appReducer = (state = initialState, action) => {
	switch (action.type) {
		case USER_TYPE.LOGOUT:
			return {
				...state,
				wasLogout: !state.wasLogout,
			};
		case APP_TYPE.OPEN_MODAL:
			return {
				...state,
				modal: {
					...state.modal,
					...action.payload,
					isOpen: true,
				},
			};
		case APP_TYPE.CLOSE_MODAL:
			return initialState;
		default:
			return state;
	}
};
