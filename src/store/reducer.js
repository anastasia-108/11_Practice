import { combineReducers } from "redux";
import { appReducer } from './app';
import { userReducer } from './user';
import { postReducer } from './post';


export const rootReducer = combineReducers({
	app: appReducer,
	user: userReducer,
	post: postReducer,
});
