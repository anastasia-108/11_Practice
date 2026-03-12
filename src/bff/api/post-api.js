import { get, post, del, patch } from '../http';

export const getAllPosts = () => get('/posts');

export const getPost = (postId) => get(`/posts/${postId}`);

export const getComments = (postId) => get(`/comments?post_id=${postId}`);

export const updatePost = (postId, data) => patch(`/posts/${postId}`, data);

export const createComment = (data) => post(`/comments`, data);

export const deleteComment = (id) => del(`/comments/${id}`);
