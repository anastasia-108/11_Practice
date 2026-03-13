import { POST_TYPE } from './post-types';

const initialPostState = {
	id: '',
	title: '',
	imageUrl: '',
	content: '',
	publishedAt: '',
	comments: [],
};

export const postReducer = (state = initialPostState, action) => {
	switch (action.type) {
		case POST_TYPE.SET_POST_DATA:
			return {
				...state,
				...action.payload,
			};
		case POST_TYPE.RESET_POST_DATA:
			return initialPostState;
		default:
			return state;
	}
};
