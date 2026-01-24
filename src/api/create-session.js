import { ROLES } from "../constants";
import { removeComment, removePost } from "./session";

export const createSession = (user) => {
	const session = {
		userId: user.id,
		login: user.login,
		roleId: user.role_id,

		logout() {
			Object.keys(session).forEach((key) => {
				delete session[key];
			});
		},
	};

	switch (user.role_id) {
		case ROLES.ADMIN: {
			session.removeComment = removeComment;
			session.removePost = removePost;
			break;
		}
		case ROLES.MODERATOR: {
			session.removeComment = removeComment;
			break;
		}
		case ROLES.READER: {
			break;
		}
		default:
			//ничего не делать;
	}
	return session;
};
