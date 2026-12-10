// Dùng Axios gọi API CRUD
const productService = {
  getAll: () => axios.get(API_URL),
  getById: (id) => axios.get(`${API_URL}/${id}`),
  add: (product) => axios.post(API_URL, product),
  update: (id, product) => axios.put(`${API_URL}/${id}`, product),
  remove: (id) => axios.delete(`${API_URL}/${id}`),
};
