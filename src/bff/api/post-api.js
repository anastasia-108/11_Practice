import { get, post, del } from '../http';

export const getAllPosts = () => get('/posts');

export const getPost = (postId) => get(`/posts/${postId}`);

export const getComments = (postId) => get(`/comments?post_id=${postId}`);

export const createComment = (data) => post(`/comments`, data);

export const deleteComment = (id) => del(`/comments/${id}`);
