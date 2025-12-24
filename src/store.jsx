import { applyMiddleware, combineReducers, compose, createStore } from 'redux';
import { thunk } from 'redux-thunk';
import {
  appReducer,
  postReducer,
  postsReducer,
  userReduсer,
  usersReducer,
} from './reducers';

const reducer = combineReducers({
  app: appReducer,
  user: userReduсer,
  users: usersReducer,
  post: postReducer,
  posts: postsReducer,
});

const composeEnhangers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  reducer,
  composeEnhangers(applyMiddleware(thunk))
);
