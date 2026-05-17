import axios from "axios"

const API = axios.create({
    baseURL:  import.meta.env.VITE_API_URL,
})


API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const register = (data)=> API.post("/auth/register",data)

export const login = (data)=> API.post("/auth/login", data)


export const uploadImage = (formData)=> API.post("/images", formData)
export const getImages = (page =1)=> API.get(`/images?page=${page}`, formData)

export const deleteImage = (id)=> API.delete(`/images/${id}`)

export const getTransforms = (id)=> API.get(`/images/${id}/transforms`)

export const transformImage = (id, transformations)=> API.post(`/images/${id}/transform`, {transformations})


