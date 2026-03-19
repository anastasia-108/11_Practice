import { get, post, del, patch } from '../http';

export const getAllPosts = (searchPhrase, page, limit) =>
	get(`/posts?title_like=${searchPhrase}&_page=${page}&_limit=${limit}`);

export const getPost = (postId) => get(`/posts/${postId}`);

export const createPost = (data) => post(`/posts`, data);

export const updatePost = (postId, data) => patch(`/posts/${postId}`, data);

export const deletePost = (id) => del(`/posts/${id}`);

export const createComment = (data) => post(`/comments`, data);

export const getComments = (postId) => get(`/comments?post_id=${postId}`);

export const getAllComments = () => get(`/comments`);

export const deleteComment = (id) => del(`/comments/${id}`);
