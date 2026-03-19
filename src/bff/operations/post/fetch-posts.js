import * as api from '../../api';
import { getCommentsCount } from '../../utils';

export const fetchPosts = async (searchPhrase, page, limit) => {
	const {
		data: posts,
		links,
		error: postsError,
	} = await api.getAllPosts(searchPhrase, page, limit);

	if (postsError) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	const { data: comments, error: commentsError } = await api.getAllComments();
	if (commentsError) {
		return {
			error: 'Сервер недоступен',
			res: null,
		};
	}

	return {
		error: null,
		posts: posts.map((post) => ({
			id: post.id,
			title: post.title,
			imageUrl: post.image_url,
			content: post.content,
			publishedAt: post.published_at,
			commentsCount: getCommentsCount(comments, post.id),
		})),
		links,
	};
};
