import axios from "axios";

// Mengambil URL dari .env.local
const ENV = process.env.EXPO_PUBLIC_API_URL;

export const getPosts = () => {
  return axios.get(ENV + "posts");
};

export const getPostDetail = (id: number) => {
  return axios.get(ENV + "posts/" + id);
};

export const getUserDetail = (id: number) => {
  return axios.get(ENV + "users/" + id);
};

// Fungsi untuk POST data (Tugas 1)
export const postData = (data: { title: string; body: string; userId: number }) => {
  return axios.post(ENV + "posts", data);
};

// Tambahan: Fungsi untuk GET comments berdasarkan post ID (Tugas 2)
export const getPostComments = (id: number) => {
  return axios.get(ENV + `posts/${id}/comments`);
};