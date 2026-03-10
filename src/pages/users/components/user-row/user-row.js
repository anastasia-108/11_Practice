import { useState } from 'react';
import styled from 'styled-components';
import { RowWithAction, IconButton, TableRow } from '../../../../utils';
import { useServerRequest } from '../../../../hooks';

const SelectColumn = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;
`;

export const UserRow = ({
	columns,
	id: userId,
	login,
	registredAt,
	roleId: userRoleId,
	roles,
	onUserRemove,
}) => {
	const [initialRoleId, setInitialRoleId] = useState(userRoleId);
	const [selectedRoleId, setSelectedRoleId] = useState(userRoleId);
	const requestServer = useServerRequest();

	const onRoleChange = ({ target }) => {
		setSelectedRoleId(Number(target.value));
	};

	const onRoleSave = (userId, newUserRoleId) => {
		requestServer('updateUserRole', userId, newUserRoleId).then((res) => {
			if(res.error) return;
			setInitialRoleId(newUserRoleId);
		});
	};

	return (
		<RowWithAction
			onClick={() => {onUserRemove(userId)}}
			title="Удалить пользователя"
			iconClass="fa-trash-o"
			iconSize="18px"
		>
			<TableRow columns={columns}>
				<div>{login}</div>
				<div>{registredAt}</div>
				<SelectColumn>
					<select value={selectedRoleId} onChange={onRoleChange}>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option key={roleId} value={roleId}>
								{roleName}
							</option>
						))}
					</select>
					<IconButton
						onClick={() =>
							onRoleSave(userId, selectedRoleId)
						}
						title="Сохранить роль"
						iconClass="fa-floppy-o"
						size="18px"
						disabled={selectedRoleId === initialRoleId}
					/>
				</SelectColumn>
			</TableRow>
		</RowWithAction>
	);
};
