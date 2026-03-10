import { addSession, fetchSession, removeSession } from './operations';

export const sessions = {
	create(user) {
		const hash = Math.random().toString(36).slice(2);
		addSession(hash, user);
		return hash;
	},

	async remove(hash) {
		const session = await fetchSession(hash);
		if (!session?.res) {
			return false;
		}
		removeSession(session.res.id);
	},

	async access(hash, accessRoles) {
		const session = await fetchSession(hash);

		return !!session.res.user && !accessRoles.includes(session.res.user.roleId);
	},
};
