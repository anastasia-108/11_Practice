import { useDispatch } from 'react-redux';
import { H2, Table, TableRow } from '../../utils';
import { UserRow } from '../users';

const COLUMNS = '150px 200px auto';

export const Users = () => {
	const dispatch = useDispatch();

	const users = [
		{
			id: '001',
			login: 'sai',
			registredAt: '2025-02-02',
			role_id: 0,
		},
	];
	return (
		<>
			<H2>Пользователи</H2>
			<Table>
				<TableRow columns={COLUMNS}>
					<div>Логин</div>
					<div>Дата регистрации</div>
					<div>Роль</div>
				</TableRow>
				{users.map(({ id, login, registredAt, roleId }) => (
					<UserRow
						columns={COLUMNS}
						key={id}
						login={login}
						registredAt={registredAt}
						roleId={roleId}
					></UserRow>
				))}
			</Table>
		</>
	);
};
