import axios from "axios";

// Create axios instance with base URL
export const newRequest = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
});

// Function to get image URL
export const getImageUrl = (image) => {
  if (!image) return "https://via.placeholder.com/150";
  if (image.startsWith('http')) return image;
  return `http://localhost:8080/uploads/${image}`;
}; 