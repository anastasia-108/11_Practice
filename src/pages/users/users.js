import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUserRole } from '../../store/user';
import { PrivateContent } from '../../components';
import { checkAccess, H2, Table, TableRow } from '../../utils';
import { UserRow } from './components/user-row/user-row';
import { useServerRequest } from '../../hooks';
import { ROLE } from '../../constants';

const COLUMNS = '150px 200px auto';

export const Users = () => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [errorMessage, setErrorMessage] = useState('');
	const userRole = useSelector(selectUserRole);

	const requestServer = useServerRequest();

	const loadUsers = () => {
		Promise.all([requestServer('fetchUsers'), requestServer('fetchRoles')]).then(
			([userRes, rolesRes]) => {
				if (userRes.error || rolesRes.error) {
					setErrorMessage(userRes.error || rolesRes.error);
					return;
				}

				setUsers(userRes.res);
				setRoles(rolesRes.res);
			},
		);
	};

	useEffect(() => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		loadUsers();
	}, [requestServer]);

	const onUserRemove = (userId) => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}
		requestServer('removeUser', userId).then(() => {
			loadUsers();
		});
	};

	return (
		<PrivateContent access={[ROLE.ADMIN]} error={errorMessage}>
			<H2>Пользователи</H2>
			<Table>
				<TableRow $columns={COLUMNS}>
					<div>Логин</div>
					<div>Дата регистрации</div>
					<div>Роль</div>
				</TableRow>
				{users.map(({ id, login, registredAt, roleId }) => (
					<UserRow
						$columns={COLUMNS}
						key={id}
						id={id}
						login={login}
						registredAt={registredAt}
						roleId={roleId}
						roles={roles.filter(({ id: roleId }) => roleId !== ROLE.GUEST)}
						onUserRemove={onUserRemove}
					></UserRow>
				))}
			</Table>
		</PrivateContent>
	);
};
