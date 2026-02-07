import { combineReducers } from "redux";
import { appReducer } from './app';
import { userReducer } from './user';
import { usersReducer } from './users';
import { postReducer } from './post';
import { postsReducer } from './posts';


export const rootReducer = combineReducers({
	app: appReducer,
	user: userReducer,
	users: usersReducer,
	post: postReducer,
	posts: postsReducer,
});
