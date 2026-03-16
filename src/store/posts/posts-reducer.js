const initialPostsState = {
	id: '',
	title: '',
	imageUrl: '',
	content: '',
	publishedAt: '',
	commentCount: '',
};

export const postsReduser = (state = initialPostsState, action) => {
	switch (action.type) {
		default:
			return state;
	}
};
