import { APP_TYPE } from './app-types';

export const openModal = (modalParams) => ({
	type: APP_TYPE.OPEN_MODAL,
	payload: modalParams,
});

export const closeModal = {
	type: APP_TYPE.CLOSE_MODAL,
};
