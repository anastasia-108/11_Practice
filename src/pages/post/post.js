import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useLayoutEffect } from 'react';
import { useMatch, useParams } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { PostContent, PostComments, PostForm } from './components';
import { loadPostAsync, selectPost, resetPostData } from '../../store/post';

const PostContainer = () => {
	const dispatch = useDispatch();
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
			return;
		}

		dispatch(loadPostAsync(requestServer, postId));
	}, [dispatch, requestServer, postId, isCreating]);

	if (!post) return <div>Загрузка...</div>;

	return (
		<>
			{isCreating || isEditing ? (
				<PostForm post={post} />
			) : (
				<>
					<PostContent post={post} />
					<PostComments comments={post?.comments || []} postId={post.id} />
				</>
			)}
		</>
	);
};

export const Post = styled(PostContainer)``;
