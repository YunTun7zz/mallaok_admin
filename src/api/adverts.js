import request from "@/utils/request";

export function getAdverts(params) {
  return request({
    url: "/api/super/adverts",
    method: "get",
    params,
  });
}
export function save_advert(data) {
  return request({
    url: "/api/super/adverts",
    method: "post",
    data,
  });
}
export function updateAdvert(data) {
  return request({
    url: "/api/super/adverts/" + data.id,
    method: "put",
    data,
  });
}
export function deleteAdvert(id) {
  return request({
    url: "/api/super/adverts/" + id,
    method: "delete",
  });
}
