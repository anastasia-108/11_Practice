import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { selectUserId } from '../../../../store/user';
import { useServerRequest } from '../../../../hooks';
import { addCommentAsync, removeCommentAsync } from '../../../../store/post';
import { Icon, RowWithAction } from '../../../../utils';
import { closeModal, openModal } from '../../../../store/app';

const Textarea = styled.textarea`
	flex: 1;
	height: 80px;
	padding: 10px;
	resize: none;
	width: 100%;

	border-radius: inherit;
	border-style: none;
	&:focus {
		outline: none;
	}
`;

const CommentsList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 15px;

	width: 100%;
`;

const Comment = styled.div`
	margin: 10px 20px;
`;

const CommentHeader = styled.div`
	display: flex;
	justify-content: space-between;

	align-items: center;
	gap: 10px;
	margin-bottom: 5px;
`;

const CommentHeaderContent = styled.div`
	display: flex;
	gap: 5px;

	font-size: 15px;
	line-height: 1;
`;

const CommentText = styled.div`
	line-height: 1.5;
`;

const PostCommentsContainer = ({ comments, postId }) => {
	const [newComment, setNewComment] = useState('');
	const dispatch = useDispatch();
	const userId = useSelector(selectUserId);
	const requestServer = useServerRequest();

	const onNewCommentAdd = (userId, postId, content) => {
		dispatch(addCommentAsync(requestServer, userId, postId, content));
		setNewComment('');
	};

	const onCommentDelete = (commentId) => {
		dispatch(
			openModal({
				text: 'Удалить комментарий?',
				onConfirm: () => {
					dispatch(removeCommentAsync(requestServer, postId, commentId));
					dispatch(closeModal);
				},
				onCancel: () => dispatch(closeModal),
			}),
		);
	};

	return (
		<>
			<RowWithAction
				onClick={() => {
					onNewCommentAdd(userId, postId, newComment);
				}}
				title="Отправить комментарий"
				iconClass="fa-paper-plane-o"
				iconSize="18px"
			>
				<Textarea
					name="comment"
					value={newComment}
					placeholder="Комментарий..."
					onChange={({ target }) => setNewComment(target.value)}
				></Textarea>
			</RowWithAction>
			<CommentsList>
				{comments.map(({ id, content, publishedAt, author }) => (
					<RowWithAction
						key={id}
						onClick={() => onCommentDelete(id)}
						title="Удалить комментарий"
						iconClass="fa-trash-o"
						iconSize="18px"
					>
						<Comment>
							<CommentHeader>
								<CommentHeaderContent>
									<Icon iconClass="fa-user-circle-o" />
									{author}
								</CommentHeaderContent>
								<CommentHeaderContent>
									<Icon iconClass="fa-calendar-o" />
									{publishedAt}
								</CommentHeaderContent>
							</CommentHeader>
							<CommentText>{content}</CommentText>
						</Comment>
					</RowWithAction>
				))}
			</CommentsList>
		</>
	);
};

export const PostComments = styled(PostCommentsContainer)`
	width: 100%;
`;
