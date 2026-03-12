import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useServerRequest } from '../../../../hooks';
import { FormLayout, Input } from '../../../../utils';
import { PostMetaRow } from '../post-meta-row/post-meta-row';
import { sanitizeContent } from './utils/sanitize-content';
import { savePostAsync } from '../../../../store/post';

const ContainerContent = styled.div`
	width: 100%;
`;
const Header = styled.div`
	margin-bottom: 20px;
	width: 100%;
`;

const Text = styled.div`
	margin: 30px 0;
	line-height: 1.6;
	white-space: pre-line;
`;

const PostFormContainer = ({ id, title, imageUrl, content, publishedAt }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();

	const titleRef = useRef(null);
	const imageRef = useRef(null);
	const contentRef = useRef(null);

	const onSave = () => {
		const newTitle = titleRef.current.value;
		const newImageUrl = imageRef.current.value;
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			savePostAsync(requestServer, id, {
				title: newTitle,
				imageUrl: newImageUrl,
				content: newContent,
			}),
		).then(() => navigate(`/post/${id}`));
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

	return (
		<>
			<FormLayout width="100%">
				<Input
					ref={imageRef}
					defaultValue={imageUrl}
					placeholder="Изображение..."
				/>
				<Input ref={titleRef} defaultValue={title} placeholder="Заголовок..." />
			</FormLayout>
			<ContainerContent>
				<Header>
					<PostMetaRow
						publishedAt={publishedAt}
						editButtonOnClick={onSave}
						editButtonTitle="Сохранить статью"
						editButtonClass="fa-floppy-o"
						editButtonSize="18px"
						onDelete={() => {}}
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
