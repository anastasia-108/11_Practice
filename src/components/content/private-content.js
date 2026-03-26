import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { selectUserRole } from '../../store/user';
import { ERROR, PROP_TYPE } from '../../constants';
import { checkAccess } from '../../utils';
import { H2 } from '../../utils';
import { Error } from '../error/error';

export const PrivateContent = ({ children, access, serverError = null }) => {
	const userRole = useSelector(selectUserRole);
	const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED;
	const error = serverError || accessError;

	return error ? (
		<Error>
			<H2>Ошибка</H2>
			<div>{error}</div>
		</Error>
	) : (
		children
	);
};

PrivateContent.propTypes = {
	children: PROP_TYPE.CHILDREN,
	access: PROP_TYPE.ACCESS,
	serverError: PROP_TYPE.ERROR,
};
