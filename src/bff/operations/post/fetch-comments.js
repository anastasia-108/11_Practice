import * as api from '../../api';

export const fetchComments = async (postId) => {
	const { data: comments, error: commentsError } = await api.getComments(postId);

	if (commentsError || !comments) {
		return {
			error: 'Комментарии не найдены',
			res: null,
		};
	}

	return {
		error: null,
		res: {
			comments: comments.map((comment) => ({
				postId: comment.post_id,
				authorId: comment.author_id,
				publishedAt: comment.published_at,
				content: comment.content,
				id: comment.id,
			})),
		},
	};
};
