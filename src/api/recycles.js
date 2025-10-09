import request from "@/utils/request";
export function getRecycleDetail(id) {
  return request({
    url: "/api/super/recycles/" + id,
    method: "get",
  });
}
export function getRecycleList(data) {
  return request({
    url: "/api/super/recycles",
    method: "get",
    data,
    params: data,
  });
}
// 订单状态
export function setOrderStatus(data) {
  return request({
    url: `/api/super/orders/${data.id}/status`,
    method: "post",
    data,
  });
}
// 批量订单状态
export function batchOrderStatus(data) {
  return request({
    url: `/api/super/orders/batch/status`,
    method: "post",
    data,
  });
}
