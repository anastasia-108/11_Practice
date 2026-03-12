import styled from 'styled-components';
import { Icon, IconButton } from '../../../../utils';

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

export const PostMetaRow = ({
	publishedAt,
	editButtonOnClick,
	editButtonTitle,
	editButtonClass,
	editButtonSize,
	onDelete,
}) => {
	return (
		<MetaRow>
			<Date>
				<Icon iconClass="fa-calendar" />
				{publishedAt}
			</Date>
			<Actions>
				<IconButton
					onClick={() => editButtonOnClick()}
					title={editButtonTitle}
					iconClass={editButtonClass}
					size={editButtonSize}
				/>
				<IconButton
					onClick={() => onDelete()}
					title="Удалить статью"
					iconClass="fa-trash"
					size="18px"
				/>
			</Actions>
		</MetaRow>
	);
};
