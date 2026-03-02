import { useEffect, useState } from 'react';
import { Content } from '../../components';
import { H2, Table, TableRow } from '../../utils';
import { UserRow } from './user-row/user-row';
import { useServerRequest } from '../../hooks';
import { ROLE } from '../../constants';

const COLUMNS = '150px 200px auto';

export const Users = () => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [errorMessage, setErrorMessage] = useState('');
	const [shouldUpdateUserlist, setShouldUpdateUserlist] = useState(false);

	const requestServer = useServerRequest();

	const onUserRemove = (userId) => {
		requestServer('removeUser', userId).then(() => {
			setShouldUpdateUserlist(!shouldUpdateUserlist);
		})
	}

	useEffect(() => {
		Promise.all([
			requestServer('fetchUsers'),
			requestServer('fetchRoles'),
		]).then(([userRes, rolesRes]) => {
			if (userRes.error || rolesRes.error) {
				setErrorMessage(userRes.error || rolesRes.error);
				return;
			}
			setUsers(userRes.res);
			setRoles(rolesRes.res);
		});
	}, [requestServer, shouldUpdateUserlist]);

	return (
		<Content error={errorMessage}>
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
						id={id}
						login={login}
						registredAt={registredAt}
						roleId={roleId}
						roles={roles.filter(({ id: roleId }) => roleId !== ROLE.GUEST)}
						onUserRemove={onUserRemove}
					></UserRow>
				))}
			</Table>
		</Content>
	);
};
