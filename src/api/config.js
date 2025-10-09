import request from "@/utils/request";

export function getConfigs(data) {
  return request({
    url: "/api/super/configs",
    method: "get",
    data,
    params: data,
  });
}

export function updateConfig(data) {
  return request({
    url: "/api/super/configs/" + data.id,
    method: "put",
    data,
  });
}

// export function addConfig(data) {
//   return request({
//     url: "/api/super/configs",
//     method: "post",
//     data,
//   });
// }

export function addConfig(data) {
  return request({
    url: "/api/super/config/add",
    method: "post",
    data,
  });
}
// 导出统计数据
export function getDashboard(data) {
  return request({
    url: "/api/super/dashboard",
    method: "get",
    data,
    params: data,
  });
}
// 个人中心
export function getPersonal(data) {
  return request({
    url: "/api/super/personal",
    method: "get",
    data,
    params: data,
  });
}
