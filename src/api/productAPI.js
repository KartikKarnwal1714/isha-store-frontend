import api from "./client";

export const getProducts = (params = {}, signal) => {
  return api.get("/products", {
    params,
    signal,
  });
};

export const getSingleProduct = (id) => {
  return api.get(`/products/${id}`);
};

export const trackProductSearch = (query) => {
  return api.post("/products/track-search", {
    query,
  });
};