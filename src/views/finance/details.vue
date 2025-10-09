<template>
    <div class="container">
        <el-main>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="ID" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.id }}
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="用户名" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.user.username }}
                    </template>
                </el-table-column>
                <el-table-column prop="before_balance" label="操作之前" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.before_balance }}
                    </template>
                </el-table-column>
                <el-table-column prop="after_balance" label="操作之后" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.after_balance }}
                    </template>
                </el-table-column>
                <el-table-column prop="change_amount" label="操作金额" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.change_amount }}
                    </template>
                </el-table-column>
                <el-table-column prop="created_at" label="操作时间" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.created_at }}
                    </template>
                </el-table-column>
                <el-table-column prop="description" label="描述" align="center">
                    <template slot-scope="scope">
                        {{ scope.row.description }}
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
                    @current-change="handleBalanceCurrentChange" :page-size="limit" />
            </div>
        </el-main>
    </div>
</template>

<script>
let that = null
import { getWithdrawsLogs } from '@/api/withdraws'
export default {
    data() {
        return {
            list: [],
            page: 1,
            limit: 20,
            total: 0,
        }
    },
    created() {
        that = this
        that.get_list()
    },
    methods: {
        get_list() {
            let data = {}
            data.user_id = that.$route.query.user_id
            data.page = that.page
            data.limit = that.limit
            getWithdrawsLogs(data).then((res) => {
                if (res.status == 200) {
                    that.list = res.data
                    that.total = res.pagination.total
                }
            })
        },
        handleBalanceCurrentChange(val) {
            that.page = val
            that.get_list()
        },

    },
}
</script>

<style lang="scss" scoped></style>