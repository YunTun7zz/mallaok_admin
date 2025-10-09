import request from "@/utils/request";

// 会员提现
export function getWithdrawsList(params) {
  return request({
    url: "/api/super/withdraws",
    method: "get",
    params,
  });
}
// 会员提现详情
export function getWithdrawsDetail(id) {
  return request({
    url: `/api/super/withdraws/${id}`,
    method: "get",
  });
}
// 会员提现审核
export function reviewWithdraws(data) {
  return request({
    url: `/api/super/withdraws/${data.id}/review`,
    method: "POST",
    data,
  });
}
// 会员提现日志
export function getWithdrawsLogs(params) {
  return request({
    url: `/api/super/balance/logs`,
    method: "get",
    params,
  });
}
