import styled from 'styled-components';
import { Icon } from '../../../../utils';
import { Link } from 'react-router-dom';
import { PROP_TYPE } from '../../../../constants';

const PostCardContainer = styled.div``;

const PostCardSearch = styled.div``;

const PostCardList = styled.div``;

const PostCardItem = styled.div`
	display: flex;
	flex-wrap: wrap;

	width: 280px;
	height: 250px;
	border-radius: 8px;
	border: 1px solid #ccc;
`;

const PostCardImage = styled.img`
	width: 100%;
	height: 150px;

	object-fit: cover;
	float: left;
	border-radius: 8px 8px 0px 0px;
`;

const PostCardInfo = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 100%;
	height: 100px;
	padding: 3px 7px 10px;
	border-top: 1px solid #ccc;
	text-decoration: none;
	color: #000000;
`;

const PostCardTitle = styled.div`
	font-weight: 700;
`;

const PostCardMetaRow = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
`;

const PostCardInfoWithIcon = styled.div`
	display: flex;
	align-items: center;
	gap: 7px;
`;

export const MainPostCard = ({ id, title, imageUrl, publishedAt, commentsCount }) => {
	return (
		<PostCardContainer>
			<PostCardSearch />
			<PostCardList>
				<Link to={`/post/${id}`}>
					<PostCardItem>
						<PostCardImage src={imageUrl} alt={title} />
						<PostCardInfo>
							<PostCardTitle>{title}</PostCardTitle>
							<PostCardMetaRow>
								<PostCardInfoWithIcon>
									<Icon iconClass="fa-calendar" />
									{publishedAt}
								</PostCardInfoWithIcon>
								<PostCardInfoWithIcon>
									<Icon iconClass="fa-comment-o " />
									{commentsCount}
								</PostCardInfoWithIcon>
							</PostCardMetaRow>
						</PostCardInfo>
					</PostCardItem>
				</Link>
			</PostCardList>
		</PostCardContainer>
	);
};

MainPostCard.propTypes = {
	id: PROP_TYPE.POST_CARD_ID,
	title: PROP_TYPE.POST_CARD_TITLE,
	imageUrl: PROP_TYPE.POST_CARD_IMAGE_URL,
	publishedAt: PROP_TYPE.POST_CARD_PUBLISHED_AT,
	commentsCount: PROP_TYPE.POST_CARD_COMMENTS_COUNT,
};
