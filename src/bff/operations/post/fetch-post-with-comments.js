import * as api from '../../api';

export const fetchPostWithComments = async (postId) => {
	try {
		const { data: post, error: postError } = await api.getPost(postId);

		if (postError || !post) {
			return {
				error: 'Статья не найдена',
				res: null,
			};
		}

		const { data: comments, error: commentsError } = await api.getComments(postId);

		if (commentsError || !comments) {
			return {
				error: 'Комментарии не найдены',
				res: null,
			};
		}

		const { data: users, error: usersError } = await api.getAllUsers();

		if (usersError || !users) {
			return {
				error: 'Сервер недоступен',
				res: null,
			};
		}

		const commentsWithAuthor = comments.map((comment) => {
			const user = users.find(({ id }) => id === comment.author_id);
			return {
				postId: comment.post_id,
				authorId: comment.author_id,
				publishedAt: comment.published_at,
				content: comment.content,
				id: comment.id,
				author: user?.login,
			};
		});

		return {
			error: null,
			res: {
				id: post.id,
				title: post.title,
				imageUrl: post.image_url,
				content: post.content,
				publishedAt: post.published_at,
				comments: commentsWithAuthor,
			},
		};
	} catch (error) {
		return {
			error: error.message,
			res: null,
		};
	}
};
