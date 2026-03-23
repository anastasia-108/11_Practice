import { POST_TYPE } from './post-types';

export const setPostData = (postData) => ({
	type: POST_TYPE.SET_POST_DATA,
	payload: postData,
});

export const resetPostData = {
	type: POST_TYPE.RESET_POST_DATA,
};

export const loadPostAsync = (requestServer, postId) => async (dispatch) => {
	const postData = await requestServer('fetchPostWithComments', postId);
	if (postData.res) {
		dispatch(setPostData(postData.res));
	}
	return postData;
};

export const savePostAsync = (requestServer, postId, newPostData) => async (dispatch) => {
	const postData = await requestServer('savePost', postId, newPostData);
	if (postData.error) {
		return;
	}
	dispatch(setPostData(postData.res));
	return postData.res;
};

export const removePostAsync = (requestServer, postId) => async () => {
	const postData = await requestServer('removePost', postId);
	if (postData.error) {
		return;
	}
	return postData;
};

export const addCommentAsync =
	(requestServer, userId, postId, content) => async (dispatch) => {
		const postData = await requestServer('addComment', userId, postId, content);
		if (postData.error) {
			return;
		}
		dispatch(setPostData(postData.res));
	};

export const removeCommentAsync =
	(requestServer, postId, commentId) => async (dispatch) => {
		const postData = await requestServer('removePostComment', postId, commentId);
		if (postData.error) {
			return;
		}
		dispatch(setPostData(postData.res));
	};
