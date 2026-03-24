import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import {
	checkPageAccess,
	IconButton,
	IconLinkButton,
	PrimaryLinkButton,
} from '../../../../utils';
import {
	logoutUser,
	selectUserRole,
	selectUserLogin,
	selectUserSessionHash,
} from '../../../../store/user';
import { ROLE } from '../../../../constants';
import { server } from '../../../../bff';

const Actions = styled.div`
	display: flex;
	flex-direction: column;
	align-items: end;
	gap: 3px;
`;

const IconGroup = styled.div`
	display: flex;
	align-items: center;
	gap: 5px;
`;

const UserLogin = styled.p`
	font-size: ${({ size = '18px' }) => size};
	font-weight: 700;
	line-height: 1;
`;

export const UserActions = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const hash = useSelector(selectUserSessionHash);
	const isAdmin = roleId === ROLE.ADMIN;
	const isGuest = roleId === ROLE.GUEST;

	const onLogout = async () => {
		if (!hash) {
			return;
		}
		await server.logoutRequest(hash);
		dispatch(logoutUser(hash));
		sessionStorage.removeItem('userData');
		const isAllowed = checkPageAccess(location.pathname, ROLE.GUEST);
		if (!isAllowed) {
			navigate('/login');
		}
	};

	return (
		<Actions>
			{isGuest ? (
				<PrimaryLinkButton to="/login">Войти</PrimaryLinkButton>
			) : (
				<IconGroup>
					<UserLogin size="18px">{login}</UserLogin>
					<IconButton
						onClick={onLogout}
						title="Выход"
						iconClass="fa-sign-out"
						size="18px"
					/>
				</IconGroup>
			)}
			<IconGroup>
				<IconButton
					onClick={() => navigate(-1)}
					title="Назад"
					iconClass="fa-backward"
					size="18px"
				/>
				{isAdmin && (
					<>
						<IconLinkButton
							to="/post"
							title="Создать статью"
							iconClass="fa-file-text-o"
							size="18px"
						/>
						<IconLinkButton
							to="/users"
							title="Пользователи"
							iconClass="fa-users"
							size="18px"
						/>
					</>
				)}
			</IconGroup>
		</Actions>
	);
};
