import request from "@/utils/request";
// 订单列表
export function getOrderList(data) {
  return request({
    url: `/api/super/orders?page=${data.page}&limit=${data.limit}&username=${data.username}&status=${data.status}`,
    method: "get",
  });
}
// 订单详情
export function getOrderDetail(data) {
  return request({
    url: `/api/super/orders/${data.id}`,
    method: "get",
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
// 订单状态选项
export function getOrderStatusOptions() {
  return request({
    url: `/api/super/order/status/options`,
    method: "get",
  });
}
// 订单发货
export function setOrderDelivery(data) {
  return request({
    url: `/api/super/orders/${data.id}/delivery`,
    method: "post",
    data,
  });
}

// 批量操作
export function batchStatus(data) {
  return request({
    url: `/api/super/orders/${data.id}/status`,
    method: "post",
    data,
  });
}
