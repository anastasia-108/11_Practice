import { Link, useNavigate } from 'react-router-dom';
import { IconButton, IconLinkButton, PrimaryLinkButton } from '../../../../utils';
import styled from 'styled-components';

const Actions = styled.div`
	display: flex;
	flex-direction: column;
	align-items: end;
	gap: 3px;
`;

const IconGroup = styled.div`
	display: flex;
	align-items: center;
`;

export const UserActions = ({ onLogin, onBack, onCreatePost, onOpenUsers }) => {
	const navigate = useNavigate();

	return (
		<Actions>
			{/* <IconButton
				onClick={onLogin}
				title="login"
				iconClass="fa-sign-out"
				size="18px"
				iconMargin="0 0 0 7px"
			>
				login
			</IconButton> */}
			<PrimaryLinkButton to="/login">Войти</PrimaryLinkButton>
			<IconGroup>
				<IconButton
					to="/"
					onClick={() => navigate(-1)}
					title="Назад"
					iconClass="fa-backward"
					size="18px"
					iconMargin="0 0 0 7px"
				/>
				<IconLinkButton
					to="/post"
					title="Создать статью"
					iconClass="fa-file-text-o"
					size="18px"
					iconMargin="0 0 0 7px"
				/>

				<IconLinkButton
					to="/users"
					title="Пользователи"
					iconClass="fa-users"
					size="18px"
					iconMargin="0 0 0 7px"
				/>
			</IconGroup>
		</Actions>
	);
};
