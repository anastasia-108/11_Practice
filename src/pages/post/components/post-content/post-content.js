import styled from 'styled-components';
import { H3, Icon, IconButton } from '../../../../utils';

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
const MetaRow = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
`;
const Date = styled.div`
	display: flex;
	align-items: center;
	gap: 8px;
	color: #555;
`;
const Actions = styled.div`
	display: flex;
	gap: 5px;
	cursor: pointer;
`;
const Text = styled.div`
	margin: 30px 0;
	line-height: 1.6;
`;


const PostContentContainer = ({ title, imageUrl, content, publishedAt }) => {
	return (
		<>
			<Image src={imageUrl} alt={title} />
			<ContainerContent>
				<Header>
					<H3>{title}</H3>
					<MetaRow>
						<Date>
							<Icon iconClass="fa-calendar" />
							{publishedAt}
						</Date>
						<Actions>
							<IconButton
								onClick={() => {}}
								title="Редактировать статью"
								iconClass="fa-pencil"
								size="18px"
							/>
							<IconButton
								onClick={() => {}}
								title="Удалить статью"
								iconClass="fa-trash"
								size="18px"
							/>
						</Actions>
					</MetaRow>
				</Header>
				<Text>{content}</Text>
			</ContainerContent>
		</>
	);
};

export const PostContent = styled(PostContentContainer)`
	width: 100%;
`;
