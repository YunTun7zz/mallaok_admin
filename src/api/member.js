import request from "@/utils/request";

// 获取会员等级列表
export function getMemberLevels() {
  return request({
    url: "/api/super/user/levels",
    method: "get",
  });
}

// 会员等级列表
export function addLevel(data) {
  return request({
    url: "/api/super/user/levels",
    method: "post",
    data,
  });
}

// 删除会员等级
export function deleteLevel(data) {
  return request({
    url: `/api/super/user/levels/${data.id}`,
    method: "delete",
  });
}

// 更新会员等级
export function updateLevel(data) {
  return request({
    url: `/api/super/user/levels/${data.id}`,
    method: "put",
    data,
  });
}

// 会员列表
export function getMemberList(data) {
  return request({
    url: `/api/super/users?page=${data.page}&limit=${data.limit}&search=${data.search}&level_id=${data.level_id}`,

    method: "get",
  });
}

// // 冻结会员资金
// export function freezeMoney(data, q) {
//   return request({
//     url: `/api/super/users/${q}/balance/freeze`,
//     method: "post",
//     data,
//   });
// }

// 会员状态
export function memberStatus(data, q) {
  return request({
    url: `/api/super/users/${q}/status`,
    method: "post",
    data,
  });
}
// 允许提现
export function allowCash(data, q) {
  return request({
    url: `/api/super/users/${q}/allow-cash`,
    method: "post",
    data,
  });
}
// 允许回收
export function allowRecycle(data, q) {
  return request({
    url: `/api/super/users/${q}/allow-recycle`,
    method: "post",
    data,
  });
}
// 会员余额
export function ChangeBalance(data, q) {
  return request({
    url: `/api/super/users/${q}/balance/add`,
    method: "post",
    data,
  });
}
// 修改密码
export function ChangePassword(data, q) {
  return request({
    url: `/api/super/users/${q}/password`,
    method: "post",
    data,
  });
}

// 冻结资金
export function freezeMoney(data, q) {
  return request({
    url: `/api/super/users/${q}/allow-order`,
    method: "post",
    data,
  });
}

// 配置状态
export function configStatus(data, q) {
  return request({
    url: `/api/super/users/${q}/config-status`,
    method: "post",
    data,
  });
}

// 修改等级
export function changeLevel(data, q) {
  return request({
    url: `/api/super/users/${q}/level`,
    method: "post",
    data,
  });
}

// 会员余额日志
export function getBalanceLogs(data, q) {
  return request({
    url: `/api/super/users/${q}/balance/logs?page=${data.page}&limit=${data.limit}`,
    method: "get",
  });
}
// 修改信用分
export function changeCreditScore(data, q) {
  return request({
    url: `/api/super/users/${q}/credit-score`,
    method: "post",
    data,
  });
}

// 会员备注
export function changeRemark(data, q) {
  return request({
    url: `/api/super/users/${q}/remark`,
    method: "post",
    data,
  });
}

// 会员绑定的银行账号
export function getBanks(data, q) {
  return request({
    url: `/api/super/user/${q}/banks?page=${data.page}&limit=${data.limit}`,
    method: "get",
  });
}
// 会员绑定的银行账号
export function addBank(data, q) {
  return request({
    url: `/api/super/user/${q}/banks`,
    method: "post",
    data,
  });
}
// 会员绑定的银行账号
export function deleteBank(e) {
  return request({
    url: `/api/super/user/${e.user_id}/banks/${e.id}`,
    method: "delete",
  });
}
// 会员绑定的银行账号
export function updateBank(data, q) {
  let datas = {};
  datas.id = data.bank_id;
  datas.bank_name = data.bank_name;
  datas.card_number = data.card_number;
  datas.card_holder = data.card_holder;
  return request({
    url: `/api/super/user/${q}/banks/${data.id}`,
    method: "put",
    data: datas,
  });
}

// 会员绑定的银行账号
export function updateAdminId(data, q) {
  return request({
    url: `/api/super/users/${data.user_id}/admin-id`,
    method: "POST",
    data,
  });
}
