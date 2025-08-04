import axios from "axios";
const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getAllPosts = () =>
  axios.get(`${BASE_URL}/posts`).then((res) => res.data);

export const getPostComments = (postId) =>
  axios.get(`${BASE_URL}/posts/${postId}/comments`).then((res) => res.data);

export const updateComment = (id, data) =>
  axios.put(`${BASE_URL}/comments/${id}`, data).then((res) => res.data);
