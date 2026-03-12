import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { H3 } from '../../../../utils';
import { PostMetaRow } from '../post-meta-row/post-meta-row';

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

const PostContentContainer = ({ id, title, imageUrl, content, publishedAt }) => {
	const navigate = useNavigate();

	return (
		<>
			<Image src={imageUrl} alt={title} />
			<ContainerContent>
				<Header>
					<H3>{title}</H3>
					<PostMetaRow
						publishedAt={publishedAt}
						editButtonOnClick={() => navigate(`/post/${id}/edit`)}
						editButtonTitle="Редактировать статью"
						editButtonClass="fa-pencil"
						editButtonSize="18px"
						onDelete={() => {}}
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
