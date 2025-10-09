import request from "@/utils/request";

export function getCategories(data) {
  return request({
    url: "/api/super/categories",
    method: "get",
    data,
    params: data,
  });
}

export function addCategory(data) {
  return request({
    url: "/api/super/categories",
    method: "post",
    data,
  });
}
export function getBrands(data) {
  return request({
    url: "/api/super/brands",
    method: "get",
    data,
    params: data,
  });
}
export function addBrand(data) {
  return request({
    url: "/api/super/brands",
    method: "post",
    data,
  });
}
export function getProducts(data) {
  return request({
    url: "/api/super/products",
    method: "get",
    data,
    params: data,
  });
}
export function addProduct(data) {
  return request({
    url: "/api/super/products",
    method: "post",
    data,
  });
}
export function editProduct(data) {
  return request({
    url: `/api/super/products/${data.id}`,
    method: "put",
    data,
  });
}
export function deleteProduct(id) {
  return request({
    url: `/api/super/products/${id}`,
    method: "delete",
  });
}

export function editBrand(data) {
  return request({
    url: `/api/super/brands/${data.id}`,
    method: "put",
    data,
  });
}
export function deleteBrand(id) {
  return request({
    url: `/api/super/brands/${id}`,
    method: "delete",
  });
}
export function editCategory(data) {
  return request({
    url: `/api/super/categories/${data.id}`,
    method: "put",
    data,
  });
}
export function deleteCategory(id) {
  return request({
    url: `/api/super/categories/${id}`,
    method: "delete",
  });
}
// 商品状态
export function changeStatus(data, q) {
  return request({
    url: `/api/super/products/${q}/status`,
    method: "post",
    data,
  });
}
