import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { RowWithAction, IconButton, TableRow } from '../../../utils';

const SelectColumn = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;
`;

export const UserRow = ({ columns, login, registredAt, roleId: userRoleId }) => {
	const dispatch = useDispatch();
	const roles = [
		{
			id: 0,
			name: 'Администратор',
		},
		{
			id: 1,
			name: 'Модератор',
		},
	];

	const onRoleChange = () => {};

	return (
		<RowWithAction
			onClick={() => dispatch(/* TODO */)}
			title="Удалить пользователя"
			iconClass="fa-trash-o"
			iconSize="18px"
		>
			<TableRow columns={columns}>
				<div>{login}</div>
				<div>{registredAt}</div>
				<SelectColumn>
					<select value={userRoleId} onChange={onRoleChange}>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option key={roleId} value={roleId}>{roleName}</option>
						))}
					</select>
					<IconButton
						onClick={() => dispatch(/* TODO */)}
						title="Сохранить роль"
						iconClass="fa-floppy-o"
						size="18px"
					/>
				</SelectColumn>
			</TableRow>
		</RowWithAction>
	);
};
