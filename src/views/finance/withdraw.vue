<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-input v-model="username" placeholder="请输入用户名" style="margin-right: 10px;width: 200px;" />
                <el-select v-model="status" placeholder="请选择状态" style="margin-right: 10px;">
                    <el-option v-for="item in status_list" :label="item.name" :value="item.id" :key="item.id" />
                </el-select>
                <el-button type="primary" @click="get_withdraws">立即搜索</el-button>
                <el-button type="info" v-if="search_switch" @click="clearSearch">清除搜索结果</el-button>
            </div>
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
                            <el-button type="primary" size="mini"
                                @click="handleWithdraws(scope.row, 1)">审核通过</el-button>
                            <el-button type="danger" size="mini" @click="handleWithdraws(scope.row, 2)">审核拒绝</el-button>
                        </div>
                    </template>
                </el-table-column>

            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="withdrawsTotal"
                    @current-change="handleWithdrawsCurrentChange" :page-size="withdraws_limit" />
            </div>
        </el-main>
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

    </div>
</template>

<script>
let that = null
import { getWithdrawsList, getWithdrawsDetail, reviewWithdraws } from "@/api/withdraws";
export default {
    data() {
        return {
            withdraws_list: [],
            withdraws_page: 1,
            withdraws_limit: 20,
            withdrawsTotal: 0,
            dialogReject: false,
            RejectId: 0,
            withdraws_remark: '',
            status: "",
            username: "",
            status_list: [

                {
                    id: 0,
                    name: '待审核'
                },
                {
                    id: 1,
                    name: '审核通过'
                },
                {
                    id: 2,
                    name: '审核拒绝'
                },
                {
                    id: 3,
                    name: '已完成'
                },
                {
                    id: 4,
                    name: '已取消'
                }
            ],
            search_switch: false

        }
    },
    created() {
        that = this
        that.get_withdraws()
    },
    methods: {
        clearSearch() {
            that.status = ""
            that.username = ""
            that.search_switch = false
            that.get_withdraws()
        },

        handleWithdrawsCurrentChange(val) {
            that.withdraws_page = val
            that.get_withdraws()
        },
        get_withdraws() {
            let data = {}
            data.page = that.withdraws_page
            data.limit = that.withdraws_limit
            data.status = that.status
            data.username = that.username
            getWithdrawsList(data).then((res) => {
                if (res.status == 200) {
                    that.withdraws_list = res.data
                    that.withdrawsTotal = res.pagination.total
                    if (that.status != "") {
                        that.search_switch = true
                    }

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
    }


}
</script>

<style lang="scss" scoped></style>