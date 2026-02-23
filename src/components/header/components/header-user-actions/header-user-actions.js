import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { IconButton, IconLinkButton, PrimaryLinkButton } from '../../../../utils';
import {
	logoutUser,
	selectUserRole,
	selectUserLogin,
	selectUserSession,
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

export const UserActions = ({ onLogin, onBack, onCreatePost, onOpenUsers }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	const onLogout = () => {
		server.logoutRequest(session);
		dispatch(logoutUser());
	};

	return (
		<Actions>
			{roleId === ROLE.GUEST ? (
				<PrimaryLinkButton to="/login">Войти</PrimaryLinkButton>
			) : (
				<IconGroup>
					<UserLogin size="18px">{login}</UserLogin>
					<IconButton
						to="/"
						onClick={onLogout}
						title="Выход"
						iconClass="fa-sign-out"
						size="18px"
					/>
				</IconGroup>
			)}
			<IconGroup>
				<IconButton
					to="/"
					onClick={() => navigate(-1)}
					title="Назад"
					iconClass="fa-backward"
					size="18px"
				/>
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
			</IconGroup>
		</Actions>
	);
};
