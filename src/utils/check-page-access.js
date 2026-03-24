import { ROLE } from '../constants';

export const checkPageAccess = (pathname, userRole) => {
	const isAdmin = ROLE.ADMIN === userRole;
	if (pathname.startsWith('/users')) {
		return isAdmin;
	}
	if (pathname.startsWith('/post')) {
		return isAdmin;
	}
	if (pathname.startsWith('/post/') && pathname.endsWith('/edit')) {
		return isAdmin;
	}
	return true;
};
