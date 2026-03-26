import { useLayoutEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useServerRequest } from '../../../../hooks';
import { FormLayout, Input } from '../../../../utils';
import { PostMetaRow } from '../post-meta-row/post-meta-row';
import { sanitizeContent } from './utils/sanitize-content';
import { savePostAsync } from '../../../../store/post';
import { PROP_TYPE } from '../../../../constants';

const ContainerContent = styled.div`
	width: 100%;
`;
const Header = styled.div`
	margin-bottom: 20px;
	width: 100%;
`;

const Text = styled.div`
	min-height: 80px;
	margin: 30px 0;
	padding: 0 12px;
	border-radius: 8px;
	border: 1px solid #ccc;
	line-height: 1.6;
	white-space: pre-line;
`;

const PostFormContainer = ({ post: { id, title, imageUrl, content, publishedAt } }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const [imageUrlValue, setImageUrlValue] = useState(imageUrl);
	const [titleValue, setTitleValue] = useState(title);
	const contentRef = useRef(null);

	useLayoutEffect(() => {
		setImageUrlValue(imageUrl);
		setTitleValue(title);
	}, [imageUrl, title]);

	const onSave = () => {
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			savePostAsync(requestServer, id, {
				title: titleValue,
				imageUrl: imageUrlValue,
				content: newContent,
			}),
		).then(({ id }) => navigate(`/post/${id}`));
	};

	const handlePaste = (event) => {
		event.preventDefault();
		const text = event.clipboardData.getData('text/plain');
		document.execCommand('insertText', false, text);
	};

	const handleKeyDown = (event) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			document.execCommand('insertLineBreak');
		}
	};

	const onImageChange = ({ target }) => setImageUrlValue(target.value);
	const onTitleChange = ({ target }) => setTitleValue(target.value);

	return (
		<>
			<FormLayout width="100%">
				<Input
					value={imageUrlValue}
					placeholder="Изображение..."
					onChange={onImageChange}
				/>
				<Input
					value={titleValue}
					placeholder="Заголовок..."
					onChange={onTitleChange}
				/>
			</FormLayout>
			<ContainerContent>
				<Header>
					<PostMetaRow
						id={id}
						publishedAt={publishedAt}
						editButtonOnClick={onSave}
						editButtonTitle="Сохранить статью"
						editButtonClass="fa-floppy-o"
						editButtonSize="18px"
					/>
				</Header>
				<Text
					ref={contentRef}
					contentEditable
					suppressContentEditableWarning
					onPaste={handlePaste}
					onKeyDown={handleKeyDown}
				>
					{content}
				</Text>
			</ContainerContent>
		</>
	);
};

export const PostForm = styled(PostFormContainer)`
	width: 100%;
`;


PostForm.propTypes = {
	id: PROP_TYPE.POST_CARD_ID,
	title: PROP_TYPE.POST_CARD_TITLE,
	imageUrl: PROP_TYPE.POST_CARD_IMAGE_URL,
	content: PROP_TYPE.POST_CARD_CONTENT,
	publishedAt: PROP_TYPE.POST_CARD_PUBLISHED_AT,
};
