import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { H3 } from '../../../../utils';
import { PostMetaRow } from '../post-meta-row/post-meta-row';
import { PROP_TYPE } from '../../../../constants';

const Image = styled.img`
	width: 400px;
	height: 250px;
	object-fit: cover;
	float: left;
	margin: 0 20px 20px 0;
`;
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

const PostContentContainer = ({
	post: { id, title, imageUrl, content, publishedAt },
}) => {
	const navigate = useNavigate();

	return (
		<>
			<Image src={imageUrl} alt={title} />
			<ContainerContent>
				<Header>
					<H3>{title}</H3>
					<PostMetaRow
						id={id}
						publishedAt={publishedAt}
						editButtonOnClick={() => navigate(`/post/${id}/edit`)}
						editButtonTitle="Редактировать статью"
						editButtonClass="fa-pencil"
						editButtonSize="18px"
					/>
				</Header>
				<Text>{content}</Text>
			</ContainerContent>
		</>
	);
};

export const PostContent = styled(PostContentContainer)`
	width: 100%;
`;

PostContent.propTypes = {
	id: PROP_TYPE.POST_CARD_ID,
	title: PROP_TYPE.POST_CARD_TITLE,
	imageUrl: PROP_TYPE.POST_CARD_IMAGE_URL,
	content: PROP_TYPE.POST_CARD_CONTENT,
	publishedAt: PROP_TYPE.POST_CARD_PUBLISHED_AT,
};
