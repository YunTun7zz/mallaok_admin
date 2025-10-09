import request from "@/utils/request";

export function getCategories(data) {
  return request({
    url: "/api/super/article/categories",
    method: "get",
    data,
    params: data,
  });
}
export function addCategory(data) {
  return request({
    url: "/api/super/article/categories",
    method: "post",
    data,
  });
}

export function getArticles(data) {
  return request({
    url: "/api/super/articles",
    method: "get",
    data,
    params: data,
  });
}
export function addArticle(data) {
  return request({
    url: "/api/super/articles",
    method: "post",
    data,
  });
}
export function editArticle(data) {
  return request({
    url: "/api/super/articles/" + data.id,
    method: "put",
    data,
    params: data,
  });
}
export function deleteArticle(data) {
  return request({
    url: "/api/super/articles/" + data.id,
    method: "delete",
  });
}

export function editCategory(data) {
  return request({
    url: "/api/super/article/categories/" + data.id,
    method: "put",
    data,
  });
}
export function deleteCategory(data) {
  return request({
    url: "/api/super/article/categories/" + data.id,
    method: "delete",
  });
}
