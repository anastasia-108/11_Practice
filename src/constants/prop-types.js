import PropTypes from 'prop-types';
import { ROLE } from './roles';

export const PROP_TYPE = {
	CHILDREN: PropTypes.node.isRequired,
	ROLE_ID: PropTypes.oneOf([Object.values(ROLE)]).isRequired,
	ROLES: PropTypes.array.isRequired,
	ACCESS: PropTypes.arrayOf(PropTypes.oneOf([Object.values(ROLE)])).isRequired,
	ERROR: PropTypes.oneOfType([PropTypes.string, PropTypes.exact(null)]),

	POST_CARD_ID: PropTypes.string.isRequired,
	POST_CARD_TITLE: PropTypes.string.isRequired,
	POST_CARD_CONTENT: PropTypes.string.isRequired,
	POST_CARD_IMAGE_URL: PropTypes.string.isRequired,
	POST_CARD_PUBLISHED_AT: PropTypes.string.isRequired,
	POST_CARD_COMMENTS_COUNT: PropTypes.number.isRequired,
	POST_CARD_COMMENTS: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
			content: PropTypes.string.isRequired,
			publishedAt: PropTypes.string.isRequired,
			author: PropTypes.string.isRequired,
		}),
	),

	USER_ID: PropTypes.string.isRequired,
	USER_LOGIN: PropTypes.string.isRequired,
	USER_REGISTRED_AT: PropTypes.string.isRequired,



};
