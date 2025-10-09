import request from "@/utils/request";

// 查看状态
export function getStatus(data) {
  return request({
    url: "/api/super/google2fa/status",
    method: "get",
    data,
    params: data,
  });
}
// 生成密钥
export function generate(data) {
  return request({
    url: "/api/super/google2fa/generate",
    method: "post",
    data,
  });
}
// 启用
export function enable(data) {
  return request({
    url: "/api/super/google2fa/enable",
    method: "post",
    data,
  });
}
// 禁用
export function disable(data) {
  return request({
    url: "/api/super/google2fa/disable",
    method: "post",
    data,
  });
}
