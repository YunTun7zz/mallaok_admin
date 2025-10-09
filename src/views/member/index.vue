<template>
  <div class="container">
    <el-main>
      <div class="top_bar">
        <el-input style="width: 300px;margin-right: 10px;" placeholder="输入关键词搜索" v-model="search"></el-input>
        <el-select v-model="member_level" placeholder="请选择等级" style="margin-right: 10px;">
          <el-option v-for="item in levels" :label="item.name" :value="item.id" :key="item.id" />
        </el-select>
        <el-button type="primary" @click="searchMember">立即搜索</el-button>
        <el-button type="info" v-if="search_switch" @click="clearSearch">清除搜索结果</el-button>
      </div>
      <el-table :data="list" style="width: 100%">
        <el-table-column prop="id" label="会员ID" align="center" />
        <el-table-column prop="username" label="用户名" align="center" />
        <el-table-column prop="level.name" label="会员等级" align="center" width="100" />
        <el-table-column prop="balance" label="余额" align="center">
          <template slot-scope="scope">
            {{ scope.row.allow_order == 1 ? scope.row.balance : 0 }}
          </template>
        </el-table-column>
        <el-table-column prop="frozen_balance" label="冻结" align="center">
          <template slot-scope="scope">
            {{ scope.row.allow_order == 1 ? 0 : scope.row.balance }}
          </template>
        </el-table-column>
        <el-table-column prop="admin" label="代理" align="center">
          <template slot-scope="scope">
            {{ scope.row.admin ? scope.row.admin.username : "未设置" }}
          </template>
        </el-table-column>
        <el-table-column prop="order_count" label="完成订单" align="center" width="100">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="button_change(scope.row, 9, 1)">{{ scope.row.order_count
            }}</el-button>
          </template>
        </el-table-column>
        <el-table-column prop="credit_score" label="信用分" align="center">
          <template slot-scope="scope">
            <div class="score" @click="changeCreditScore(scope.row)" style="cursor: pointer;">
              <el-tag type="success" style="margin-right: 10px;">
                {{ scope.row.credit_score }}
              </el-tag>
              <i class="el-icon-edit"></i>
            </div>


          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" align="center" width="80">

          <template slot-scope="scope">
            <el-tag :type="scope.row.status == 1 ? 'success' : 'danger'">
              {{ scope.row.status == 1 ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="register_ip" label="注册ip" align="center" />

        <el-table-column label="注册时间" align="center" width="150">
          <template slot-scope="scope">
            {{ formatTime(scope.row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template slot-scope="scope">
            <div class="buttons_list">
              <el-button type="Info" size="mini" @click="button_change(scope.row, 9)">详细信息</el-button>

              <el-button type="success" v-if="scope.row.status == 1" size="mini"
                @click="button_change(scope.row, 3)">封禁会员</el-button>
              <el-button type="success" v-else size="mini" @click="button_change(scope.row, 4)">解封会员</el-button>

              <el-button type="warning" v-if="scope.row.allow_order == 1" size="mini"
                @click="button_change(scope.row, 1)">冻结资金</el-button>
              <el-button type="warning" v-else size="mini" @click="button_change(scope.row, 2)">解封资金</el-button>

              <el-button type="danger" v-if="scope.row.allow_cash == 1" size="mini"
                @click="button_change(scope.row, 5)">禁止提现</el-button>
              <el-button type="danger" v-else size="mini" @click="button_change(scope.row, 6)">允许提现</el-button>

              <el-button type="primary" v-if="scope.row.allow_recycle == 1" size="mini"
                @click="button_change(scope.row, 7)">禁止回收</el-button>
              <el-button type="primary" v-else size="mini" @click="button_change(scope.row, 8)">允许回收</el-button>

              <el-button type="info" size="mini" @click="configStatusFunc(scope.row, 10)"
                v-if="scope.row.config_status == 1">设置未完成</el-button>
              <el-button type="info" size="mini" @click="configStatusFunc(scope.row, 11)" v-else>设置已完成</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
          @current-change="handleCurrentChange" :page-size="limit" />
      </div>
    </el-main>

    <el-dialog title="会员信息" :visible.sync="dialogVisible" width="80%">
      <el-tabs v-model="selectTabbar" @tab-click="handleClickTab" :value="selectTabbar">
        <el-tab-pane label="基本信息" name="basic">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="ID" :labelStyle="labelStyle">
              {{ selectMember.id }}
            </el-descriptions-item>
            <el-descriptions-item label="全名">{{ selectMember.card_holder }}</el-descriptions-item>
            <el-descriptions-item label="用户名">{{ selectMember.username }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ selectMember.phone }}</el-descriptions-item>
            <el-descriptions-item label="注册时间">{{ formatTime(selectMember.created_at) }}</el-descriptions-item>
            <el-descriptions-item label="推荐关系">{{ selectMember.admin ? selectMember.admin.username : '无'
            }}</el-descriptions-item>
            <el-descriptions-item label="所属代理">
              <el-button v-if="personal.group_id == 1" type="primary" size="mini" @click="setAdmin(selectMember)"
                style="margin-right: 10px;">设置</el-button>
              {{ selectMember.admin ? selectMember.admin.username : '未设置' }}
            </el-descriptions-item>
            <el-descriptions-item label="余额">
              <div class="buttons" style="display: inline;margin-right: 10px;">
                <el-button type="primary" size="mini" @click="balanceChange(0)">增加余额</el-button>
                <el-button type="primary" size="mini" @click="balanceChange(1)">减少余额</el-button>
                <el-button type="success" size="mini" @click="button_change(selectMember, 2)"
                  v-if="selectMember.allow_order == 0">解封资金</el-button>
                <el-button type="warning" size="mini" @click="button_change(selectMember, 1)" v-else>冻结资金</el-button>
              </div>
              <div class="text" style="display: inline;"
                :style="{ color: selectMember.allow_order == 0 ? 'red' : 'green' }">
                {{ selectMember.balance }}
              </div>
            </el-descriptions-item>
            <el-descriptions-item label="会员等级">
              <el-button type="primary" size="mini" @click="button_change(selectMember, 12)">修改等级</el-button>
              <el-tag type="success" style="margin-left: 10px;">
                {{ selectMember.level && selectMember.level.name ? selectMember.level.name : "无" }}
              </el-tag>
            </el-descriptions-item>

            <el-descriptions-item label="提现状态">
              <div class="buttons" style="margin-right: 10px;display: inline;">
                <el-button type="danger" v-if="selectMember.allow_cash == 1" size="mini"
                  @click="button_change(selectMember, 5)">
                  禁止提现
                </el-button>
                <el-button type="primary" v-else size="mini" @click="button_change(selectMember, 6)">允许提现</el-button>
              </div>
              <el-tag :type="selectMember.allow_cash == 1 ? 'success' : 'danger'">
                {{ selectMember.allow_cash == 1 ? "允许" : "禁止" }}
              </el-tag>
            </el-descriptions-item>

            <el-descriptions-item label="回收状态">
              <div class="buttons" style="margin-right: 10px;display: inline;">
                <el-button type="danger" v-if="selectMember.allow_recycle == 1" size="mini"
                  @click="button_change(selectMember, 7)">禁止回收</el-button>
                <el-button type="primary" v-else size="mini" @click="button_change(selectMember, 8)">允许回收</el-button>
              </div>
              <el-tag :type="selectMember.allow_recycle == 1 ? 'success' : 'danger'">
                {{ selectMember.allow_recycle == 1 ? "允许" : "禁止" }}
              </el-tag>
            </el-descriptions-item>

            <el-descriptions-item label="订单完成状态">
              <div class="buttons" style="margin-right: 10px;display: inline;">
                <el-button type="info" size="mini" @click="configStatusFunc(selectMember, 10)"
                  v-if="selectMember.config_status == 1">设置未完成</el-button>
                <el-button type="info" size="mini" @click="configStatusFunc(selectMember, 11)" v-else>设置已完成</el-button>
              </div>
              <el-tag :type="selectMember.config_status == 1 ? 'success' : 'danger'">
                {{ selectMember.config_status == 1 ? "已完成" : "未完成" }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="备注">
              <el-button type="primary" size="mini" @click="dialogRemark = true">修改备注</el-button>
              <div class="text" style="display: inline;margin-left: 10px;">{{ selectMember.remark }}</div>
            </el-descriptions-item>
            <el-descriptions-item label="操作">
              <el-button type="danger" size="mini" @click="dialogPassword = true">修改密码</el-button>
            </el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        <el-tab-pane label="购买订单" name="order">
          <OrderPage :username="selectMember.username" :dialogVisible="dialogVisible" />
        </el-tab-pane>
        <el-tab-pane label="提现记录" name="withdraw">
          <el-table :data="withdraws_list" style="width: 100%">
            <el-table-column prop="user_id" label="用户ID" align="center" />
            <el-table-column prop="user.username" label="用户名" align="center" />
            <el-table-column prop="amount" label="提现金额" align="center" />
            <el-table-column prop="cardholder_name" label="持卡人姓名" align="center" />
            <el-table-column prop="bank_name" label="开户行名称" align="center" />
            <el-table-column prop="card_number" label="开户行账号" align="center" />
            <el-table-column prop="status" label="状态" align="center">
              <template slot-scope="scope">
                <el-tag type="primary" v-if="scope.row.status == 0">
                  {{ scope.row.status_text }}
                </el-tag>
                <el-tag type="success" v-if="scope.row.status == 1">
                  {{ scope.row.status_text }}
                </el-tag>
                <el-tag type="danger" v-if="scope.row.status == 2">
                  {{ scope.row.status_text }}
                </el-tag>
                <el-tag type="success" v-if="scope.row.status == 3">
                  {{ scope.row.status_text }}
                </el-tag>
                <el-tag type="danger" v-if="scope.row.status == 4">
                  {{ scope.row.status_text }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="created_at" label="申请时间" align="center" />
            <el-table-column prop="updated_at" label="操作" align="center">
              <template slot-scope="scope">
                <div class="buttons" v-if="scope.row.status == 0">
                  <el-button type="primary" size="mini" @click="handleWithdraws(scope.row, 1)">审核通过</el-button>
                  <el-button type="danger" size="mini" @click="handleWithdraws(scope.row, 2)">审核拒绝</el-button>
                </div>
              </template>
            </el-table-column>

          </el-table>
          <div class="pagination">
            <el-pagination background layout="total, prev, pager, next, jumper" :total="withdrawsTotal"
              @current-change="handleWithdrawsCurrentChange" :page-size="withdraws_limit" />
          </div>
        </el-tab-pane>
        <el-tab-pane label="银行卡" name="card">
          <el-button type="primary" @click="dialogBank = true">添加银行卡</el-button>
          <el-table :data="banks_list" style="width: 100%">
            <el-table-column prop="id" label="ID" align="center" />
            <el-table-column prop="bank_name" label="银行名称" align="center" />
            <el-table-column prop="card_number" label="银行卡号" align="center" />
            <el-table-column prop="card_holder" label="持卡人姓名" align="center" />
            <el-table-column prop="created_at" label="添加时间" align="center" />
            <el-table-column prop="created_at" label="添加时间" align="center">
              <template slot-scope="scope">
                <el-button type="primary" size="mini" @click="edit_bank(scope.row)">编辑</el-button>
                <el-button type="danger" size="mini" @click="delete_bank(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagination">
            <el-pagination background layout="total, prev, pager, next, jumper" :total="bankTotal"
              @current-change="handleBankCurrentChange" :page-size="bank_limit" />
          </div>
        </el-tab-pane>
        <el-tab-pane label="金额明细" name="price">
          <el-table :data="balanceLogs" style="width: 100%">
            <el-table-column prop="id" label="ID" align="center">
              <template slot-scope="scope">
                {{ scope.row.id }}
              </template>
            </el-table-column>
            <el-table-column prop="id" label="操作之前" align="center">
              <template slot-scope="scope">
                {{ scope.row.before_balance }}
              </template>
            </el-table-column>
            <el-table-column prop="id" label="操作之后" align="center">
              <template slot-scope="scope">
                {{ scope.row.after_balance }}
              </template>
            </el-table-column>
            <el-table-column prop="id" label="操作金额" align="center">
              <template slot-scope="scope">
                {{ scope.row.change_amount }}
              </template>
            </el-table-column>
            <el-table-column prop="id" label="操作类型" align="center">
              <template slot-scope="scope">
                {{ scope.row.description }}
              </template>
            </el-table-column>
            <el-table-column prop="created_at" label="操作时间" align="center">
              <template slot-scope="scope">
                {{ scope.row.created_at }}
              </template>
            </el-table-column>
          </el-table>
          <div class="pagination">
            <el-pagination background layout="total, prev, pager, next, jumper" :total="balanceTotal"
              @current-change="handleBalanceCurrentChange" :page-size="balance_limit" />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>

    <el-dialog :title="balance_type == 0 ? '增加余额' : '减少余额'" :visible.sync="dialogBalance" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="余额" prop="balance">
          <el-input v-model="balance" autocomplete="off" placeholder="请输入金额" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitBalance">确定</el-button>
        <el-button @click="dialogBalance = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="修改备注" :visible.sync="dialogRemark" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="备注" prop="remark">
          <el-input v-model="remark" autocomplete="off" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitRemark">确定</el-button>
        <el-button @click="dialogRemark = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="修改密码" :visible.sync="dialogPassword" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="密码" prop="password">
          <el-input v-model="password" autocomplete="off" placeholder="请输入密码" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitPassword">确定</el-button>
        <el-button @click="dialogPassword = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="修改等级" :visible.sync="dialogLevel" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="等级" prop="level">
          <el-select v-model="level" placeholder="请选择等级">
            <el-option v-for="item in levels" :label="item.name" :value="item.id" :key="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitLevel">确定</el-button>
        <el-button @click="dialogPassword = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="修改信用分" :visible.sync="dialogCreditScore" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="信用分" prop="credit_score">
          <el-input v-model="credit_score" autocomplete="off" placeholder="请输入信用分" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitCreditScore">确定</el-button>
        <el-button @click="dialogCreditScore = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog :title="selectBank.id == '' ? '添加银行卡' : '修改银行卡'" :visible.sync="dialogBank" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="持卡人姓名" prop="card_holder">
          <el-input v-model="selectBank.card_holder" autocomplete="off" placeholder="请输入持卡人姓名" />
        </el-form-item>
        <el-form-item label="银行账号" prop="card_number">
          <el-input v-model="selectBank.card_number" autocomplete="off" placeholder="请输入银行账号" />
        </el-form-item>
        <el-form-item label="银行名称" prop="bank_name">
          <el-input v-model="selectBank.bank_name" autocomplete="off" placeholder="请输入银行名称" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitBank">确定</el-button>
        <el-button @click="dialogBank = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="驳回申请" :visible.sync="dialogReject" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="驳回理由" prop="withdraws_remark">
          <el-input v-model="withdraws_remark" autocomplete="off" placeholder="请输入驳回理由" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitReject">确定</el-button>
        <el-button @click="dialogReject = false">取消</el-button>
      </div>
    </el-dialog>

    <el-dialog title="绑定管理员" :visible.sync="dialogAdmin" width="40%">
      <el-form label-width="120px" class="demo-ruleForm">
        <el-form-item label="管理员" prop="admin_id">
          <el-select v-model="admin_id" placeholder="请选择管理员" style="margin-right: 10px;">
            <el-option v-for="item in admin_list" :label="item.username" :value="item.id" :key="item.id" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitAdmin">确定</el-button>
        <el-button @click="dialogAdmin = false">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
let that = null
import {
  getMemberList,
  freezeMoney,
  memberStatus,
  allowCash,
  allowRecycle,
  ChangeBalance,
  ChangePassword,
  configStatus,
  getMemberLevels,
  changeLevel,
  getBalanceLogs,
  changeCreditScore,
  changeRemark,
  getBanks,
  addBank,
  deleteBank,
  updateBank,
  updateAdminId
} from "@/api/member";
import { formatTime } from "@/utils/utils.js";
import { getWithdrawsList, getWithdrawsDetail, reviewWithdraws } from "@/api/withdraws";
import { getAdmins } from "@/api/role";
import { getOrderList, getOrderDetail } from "@/api/order";
import OrderPage from "@/components/OrderPage/index.vue";
export default {
  components: {
    OrderPage
  },
  data() {
    return {
      list: [],
      total: 0,
      page: 1,
      limit: 20,
      search: '',
      search_switch: false,
      form_data: {},
      dialogVisible: false,
      labelStyle: {
        width: '180px'
      },
      selectMember: {
        id: '',
        username: '',
        phone: '',
        created_at: '',
        card_holder: '',
        admin: '',
        balance: 0,
        level: { name: '' },
        allow_cash: 0,
        allow_recycle: 0,
        status: 0
      },
      dialogBalance: false,
      balance: "",
      balance_type: 0,
      dialogRemark: false,
      remark: "",
      dialogPassword: false,
      password: "",
      dialogLevel: false,
      level: "",
      levels: [],
      balanceLogs: [],
      balance_page: 1,
      balance_limit: 10,
      balanceTotal: 0,
      member_level: "",
      dialogCreditScore: false,
      credit_score: "",
      banks_list: [],
      bankTotal: 0,
      bank_page: 1,
      bank_limit: 10,
      dialogBank: false,
      selectBank: {
        id: '',
        user_id: '',
        card_holder: '',
        card_number: '',
        bank_name: '',
      },
      formatTime,
      withdraws_list: [],
      withdrawsTotal: 0,
      withdraws_page: 1,
      withdraws_limit: 10,
      selectTabbar: "basic",
      withdraws_remark: "",
      dialogReject: false,
      RejectId: "",

      dialogAdmin: false,
      admin_id: '',
      admin_list: [],
      personal: {}
    }
  },
  created() {
    that = this
    this.get_list()
    that.get_member_levels()
    that.get_admins()
    let personal = localStorage.getItem('user_info')
    that.personal = JSON.parse(personal)
  },
  computed: {
    anyDialogOpen() {
      return this.dialogBalance || this.dialogRemark || this.dialogPassword || this.dialogLevel || this.dialogCreditScore || this.dialogBank || this.dialogReject || this.dialogAdmin

    }
  },
  watch: {
    anyDialogOpen(newVal) {
      if (!newVal) {
        that.resetInput()
      }
    },
    dialogVisible(newVal) {
      console.log(newVal)
      if (!newVal) {
        that.selectTabbar = "basic"
      }
    }

  },
  methods: {
    setAdmin(row) {
      that.selectMember = row
      that.dialogAdmin = true
    },
    submitAdmin() {
      if (!that.admin_id) {
        that.$message({
          message: '请选择管理员',
          type: 'warning'
        })
        return
      }
      let data = {}
      data.user_id = that.selectMember.id
      data.admin_id = that.admin_id
      updateAdminId(data).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '设置成功',
            type: 'success'
          })
          that.get_list()
          that.dialogAdmin = false
          that.admin_id = ''
        }
      })
    },
    get_admins() {
      let data = {}
      data.page = 1
      data.limit = 100
      getAdmins(data).then((res) => {
        that.admin_list = res.data
      })
    },

    edit_bank(row) {
      that.selectBank = row
      that.card_holder = row.card_holder
      that.card_number = row.card_number
      that.bank_name = row.bank_name
      that.dialogBank = true
    },
    delete_bank(row) {
      deleteBank(row).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '删除成功',
            type: 'success'
          })
          that.get_banks()
        }
      })
    },
    changeCreditScore(row) {
      that.selectMember = row
      that.credit_score = row.credit_score
      that.dialogCreditScore = true
    },
    handleClickTab(tab) {
      console.log(tab.index)
      if (tab.index == 4) {
        that.balance_page = 1
        that.get_balance_logs()
      }
      if (tab.index == 3) {
        that.get_banks()
      }
      if (tab.index == 2) {
        that.get_withdraws()
      }

    },
    handleBalanceCurrentChange(val) {
      that.balance_page = val
      that.get_balance_logs()
    },
    handleWithdrawsCurrentChange(val) {
      that.withdraws_page = val
      that.get_withdraws()
    },
    handleBankCurrentChange(val) {
      that.bank_page = val
      that.get_banks()
    },
    get_withdraws() {
      let data = {}
      data.page = that.withdraws_page
      data.limit = that.withdraws_limit
      data.user_id = that.selectMember.id

      getWithdrawsList(data).then((res) => {
        if (res.status == 200) {
          that.withdraws_list = res.data
          that.withdrawsTotal = res.pagination.total
        }
      })
    },
    get_balance_logs() {
      let data = {}
      data.page = that.balance_page
      data.limit = that.balance_limit
      getBalanceLogs(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.balanceLogs = res.data
          that.balanceTotal = res.pagination.total
        }
      })
    },
    get_banks() {
      let data = {}
      data.page = that.bank_page
      data.limit = that.bank_limit
      getBanks(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.banks_list = res.data
          that.bankTotal = res.pagination.total

        }
      })
    },
    resetInput() {
      that.password = ''
      that.remark = ""
      that.resetPassword = ''
      that.level = ''
      that.credit_score = ''
      that.selectBank = {
        id: '',
        user_id: '',
        card_holder: '',
        card_number: '',
        bank_name: '',
      }
      that.RejectId = ""
      that.withdraws_remark = ""
      that.admin_id = ''
    },

    balanceChange(e) {
      that.dialogBalance = true
      that.balance_type = e
    },
    button_change(row, index, type) {
      that.selectMember = row
      if (index == 1 || index == 2) {
        that.freezeMoneyFunc(row)
      } else if (index == 3 || index == 4) {
        that.memberStatusFunc(row)
      } else if (index == 5 || index == 6) {
        that.allowCashFunc(row)
      } else if (index == 7 || index == 8) {
        that.allowRecycleFunc(row)
      } else if (index == 9) {
        that.dialogVisible = true
        if (type == 1) {
          that.selectTabbar = "order"
        }
      } else if (index == 10 || index == 11) {
        that.configStatusFunc(row)
      } else if (index == 12) {
        that.get_member_levels(index)
      }
    },


    searchMember() {
      that.page = 1
      that.get_list()
    },
    clearSearch() {
      that.search = ''
      that.search_switch = false
      that.page = 1
      this.member_level = ""
      that.get_list()
    },
    handleCurrentChange(e) {
      that.page = e
      that.get_list()
    },

    freezeMoneyFunc(row, type) {
      let data = {
        allow_order: row.allow_order == 1 ? 0 : 1
      }
      freezeMoney(data, row.id).then((res) => {
        if (res.status == 200) {
          that.get_list()
          that.$message({
            message: '操作成功',
            type: 'success'
          })
        }
      })
    },
    memberStatusFunc(row) {
      let data = {
        status: row.status == 1 ? 0 : 1
      }
      memberStatus(data, row.id).then((res) => {
        if (res.status == 200) {
          that.get_list()
          that.$message({
            message: '操作成功',
            type: 'success'
          })
        }
      })
    },
    allowCashFunc(row) {
      let data = {
        allow_cash: row.allow_cash == 1 ? 0 : 1
      }
      allowCash(data, row.id).then((res) => {
        if (res.status == 200) {
          that.get_list()
          that.$message({
            message: '操作成功',
            type: 'success'
          })
        }
      })
    },
    allowRecycleFunc(row) {
      let data = {
        allow_recycle: row.allow_recycle == 1 ? 0 : 1
      }
      allowRecycle(data, row.id).then((res) => {
        if (res.status == 200) {
          that.get_list()
          that.$message({
            message: '操作成功',
            type: 'success'
          })
        }
      })
    },
    configStatusFunc(row) {
      let data = {
        config_status: row.config_status == 1 ? 0 : 1
      }
      configStatus(data, row.id).then((res) => {
        if (res.status == 200) {
          that.get_list()
          that.$message({
            message: '操作成功',
            type: 'success'
          })
        }
      })
    },


    get_member_levels(e) {
      getMemberLevels().then((res) => {
        that.levels = res.data
        if (e == 12) {
          that.dialogLevel = true
        }

      })
    },
    get_list() {
      let data = {
        page: this.page,
        limit: this.limit,
        search: this.search,
        level_id: this.member_level
      }
      getMemberList(data).then((res) => {
        if (res.status == 200) {
          if (this.search != '' || this.member_level != '') {
            this.search_switch = true
          }
          if (that.dialogVisible) {
            res.data.forEach(item => {
              if (item.id == that.selectMember.id) {
                that.selectMember = item
              }
            })
          }
          this.list = res.data
          this.total = res.pagination.total
        }
      })
    },


    handleWithdraws(row, type) {
      if (type == 2) {
        that.dialogReject = true
        that.RejectId = row.id
        return
      }
      let data = {}
      data.status = type
      data.id = row.id
      reviewWithdraws(data).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '审核通过',
            type: 'success'
          })
          that.get_withdraws()
        }
      })
    },
    submitReject() {
      let data = {
        id: that.RejectId,
        remark: that.withdraws_remark,
        status: 2
      }
      reviewWithdraws(data).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogReject = false
          that.get_withdraws()
        }
      })


    },
    submitBank() {
      let data = {
        id: that.selectBank.id,
        card_holder: that.selectBank.card_holder,
        card_number: that.selectBank.card_number,
        bank_name: that.selectBank.bank_name,
      }
      if (data.id != '') {
        updateBank(data, that.selectMember.id).then((res) => {
          if (res.status == 200) {
            that.$message({
              message: '操作成功',
              type: 'success'
            })
            that.dialogBank = false
            that.get_banks()
          }
        })
        return
      }

      addBank(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogBank = false
          that.get_banks()
        }
      })
    },
    submitCreditScore() {
      if (that.credit_score == '') {
        that.$message({
          message: '请输入信用分',
          type: 'warning'
        })
        return
      }
      if (that.credit_score < 0) {
        that.$message({
          message: '信用分不能小于0',
          type: 'warning'
        })
        return
      }
      if (that.credit_score > 100) {
        that.$message({
          message: '信用分不能大于100',
          type: 'warning'
        })
        return
      }


      changeCreditScore({ credit_score: that.credit_score }, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogCreditScore = false
          that.get_list()
        }
      })
    },
    submitPassword() {
      if (that.password == '') {
        that.$message({
          message: '请输入密码',
          type: 'warning'
        })
        return
      }
      ChangePassword({ password: that.password }, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogPassword = false
          that.get_list()
        }
      })
    },
    submitBalance() {
      if (that.balance == '') {
        that.$message({
          message: '请输入金额',
          type: 'warning'
        })
        return
      }
      let data = {
        amount: that.balance
      }
      if (that.balance_type == 1) {
        data.amount = -that.balance
      }

      ChangeBalance(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogBalance = false
          that.get_list()
        }
      })
    },
    submitLevel() {
      if (that.level == '') {
        that.$message({
          message: '请选择等级',
          type: 'warning'
        })
        return
      }
      let data = {
        level_id: that.level
      }
      changeLevel(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogLevel = false
          that.get_list()
        }
      })
    },
    submitRemark() {
      if (that.remark == '') {
        that.$message({
          message: '请输入备注',
          type: 'warning'
        })
        return
      }
      let data = {
        remark: that.remark
      }
      changeRemark(data, that.selectMember.id).then((res) => {
        if (res.status == 200) {
          that.$message({
            message: '操作成功',
            type: 'success'
          })
          that.dialogRemark = false
          that.get_list()
        }
      })
    },
  }
}
</script>

<style lang="scss">
.buttons_list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;

  .el-button {
    margin: 0;
    margin-bottom: 10px;
  }
}
</style>
