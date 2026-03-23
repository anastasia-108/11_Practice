import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useMatch, useParams } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { PostContent, PostComments, PostForm } from './components';
import { loadPostAsync, selectPost, resetPostData } from '../../store/post';
import { PrivateContent, Error } from '../../components';
import { ROLE } from '../../constants';

export const Post = () => {
	const [error, setError] = useState(null);
	const dispatch = useDispatch();
	const [isLoading, setIsLoading] = useState(true);
	const isEditing = useMatch('/post/:postId/edit');
	const isCreating = useMatch('/post');
	const { postId } = useParams();
	const requestServer = useServerRequest();
	const post = useSelector(selectPost);

	useLayoutEffect(() => {
		dispatch(resetPostData);
	}, [dispatch, isCreating]);

	useEffect(() => {
		if (isCreating) {
			setIsLoading(false);
			return;
		}

		dispatch(loadPostAsync(requestServer, postId)).then((postData) => {
			setError(postData.error);
			setIsLoading(false);
		});
	}, [dispatch, requestServer, postId, isCreating]);

	if (isLoading) {
		return null;
	}

	return error ? (
		<Error serverError={error}></Error>
	) : isCreating || isEditing ? (
		<PrivateContent access={[ROLE.ADMIN]} serverError={error}>
			<PostForm post={post} />
		</PrivateContent>
	) : (
		<>
			<PostContent post={post} />
			<PostComments comments={post?.comments || []} postId={post.id} />
		</>
	);
};
