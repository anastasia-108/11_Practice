export const getCommentsCount = (comments = [], postId) => {
	const postComments = comments.filter(
		({ post_id: commentPostId }) => postId === commentPostId,
	);
	return postComments.length;
};
