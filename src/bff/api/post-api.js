import { get, post } from '../http';

export const getAllPosts = () => get('/posts');

export const getPost = (postId) => get(`/posts/${postId}`);

export const getComments = (postId) => get(`/comments?post_id=${postId}`);

export const createComment = (data) => post(`/comments`, data);
