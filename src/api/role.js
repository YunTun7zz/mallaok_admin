import request from "@/utils/request";

export function getGroups(data) {
  return request({
    url: "/api/super/groups",
    method: "get",
    data,
    params: data,
  });
}

export function getAdmins(data) {
  return request({
    url: "/api/super/admins",
    method: "get",
    data,
    params: data,
  });
}
export function addGroup(data) {
  return request({
    url: "/api/super/groups",
    method: "post",
    data,
  });
}
export function updateGroup(data) {
  return request({
    url: "/api/super/groups/" + data.id,
    method: "put",
    data,
  });
}
export function delGroup(id) {
  return request({
    url: "/api/super/groups/" + id,
    method: "delete",
  });
}
export function addAdmin(data) {
  return request({
    url: "/api/super/admins",
    method: "post",
    data,
  });
}
export function updateAdmin(data) {
  return request({
    url: "/api/super/admins/" + data.id,
    method: "put",
    data,
  });
}
export function delAdmin(id) {
  return request({
    url: "/api/super/admins/" + id,
    method: "delete",
  });
}
