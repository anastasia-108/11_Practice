import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useServerRequest } from '../../../../hooks';
import styled from 'styled-components';
import { Icon, IconButton } from '../../../../utils';
import { selectUserRole } from '../../../../store/user';
import { ROLE } from '../../../../constants';
import { openModal, closeModal } from '../../../../store/app';
import { removePostAsync } from '../../../../store/post';
import { PROP_TYPE } from '../../../../constants'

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
	id,
	publishedAt,
	editButtonOnClick,
	editButtonTitle,
	editButtonClass,
	editButtonSize,
}) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const userRoleId = useSelector(selectUserRole);

	const onPostDelete = (id) => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				onConfirm: () => {
					dispatch(removePostAsync(requestServer, id)).then(() => {
						navigate('/');
					});
					dispatch(closeModal);
				},
				onCancel: () => dispatch(closeModal),
			}),
		);
	};

	return (
		<MetaRow>
			<Date>
				{publishedAt && <Icon iconClass="fa-calendar" />}
				{publishedAt}
			</Date>
			{userRoleId === ROLE.ADMIN && (
				<Actions>
					<IconButton
						onClick={() => editButtonOnClick()}
						title={editButtonTitle}
						iconClass={editButtonClass}
						size={editButtonSize}
					/>
					{publishedAt && (
						<IconButton
							onClick={() => onPostDelete(id)}
							title="Удалить статью"
							iconClass="fa-trash"
							size="18px"
						/>
					)}
				</Actions>
			)}
		</MetaRow>
	);
};

PostMetaRow.propTypes = {
	id: PROP_TYPE.POST_CARD_ID,
	publishedAt: PROP_TYPE.POST_CARD_PUBLISHED_AT,
	editButtonOnClick: PropTypes.func,
	editButtonTitle: PropTypes.string,
	editButtonClass: PropTypes.string,
	editButtonSize: PropTypes.string,
};
