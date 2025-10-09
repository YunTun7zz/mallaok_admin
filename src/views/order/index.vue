<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-input v-model="username" placeholder="请输入用户名" style="margin-right: 10px;width: 200px;" />
                <el-select v-model="status" placeholder="请选择状态" style="margin-right: 10px;">
                    <el-option v-for="item in status_list" :label="item.name" :value="item.id" :key="item.id" />
                </el-select>
                <el-button type="primary" @click="get_list">立即搜索</el-button>
                <el-button type="info" v-if="search_switch" @click="clearSearch">清除搜索结果</el-button>
            </div>
            <el-table :data="order_list" style="width: 100%">
                <el-table-column prop="user_id" label="用户ID" align="center" />
                <el-table-column prop="user.username" label="用户名" align="center" />
                <el-table-column prop="order_id" label="订单编号" align="center" />
                <el-table-column prop="product.name" label="商品名称" align="center" />
                <el-table-column prop="amount" label="支付金额" align="center" />
                <el-table-column prop="status" label="状态" align="center">
                    <template slot-scope="scope">
                        <el-tag type="danger" v-if="scope.row.status == 0">
                            待付款
                        </el-tag>
                        <el-tag type="primary" v-if="scope.row.status == 1">
                            待发货
                        </el-tag>
                        <el-tag type="success" v-if="scope.row.status == 2">
                            待收货
                        </el-tag>
                        <el-tag type="info" v-if="scope.row.status == 3">
                            已发货
                        </el-tag>
                        <el-tag type="warning" v-if="scope.row.status == 4">
                            回收审核
                        </el-tag>
                        <el-tag type="success" v-if="scope.row.status == 5">
                            回收成功
                        </el-tag>
                        <el-tag type="danger" v-if="scope.row.status == 6">
                            拒绝回收
                        </el-tag>
                        <el-tag type="danger" v-if="scope.row.status == 7">
                            已取消
                        </el-tag>
                        <el-tag type="success" v-if="scope.row.status == 10">
                            已完成
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="created_at" label="下单时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <div class="buttons">
                            <el-button type="primary" size="mini" @click="handleOrder(scope.row)">查看详情</el-button>
                        </div>
                    </template>
                </el-table-column>

            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="parseInt(OrderTotal)"
                    @current-change="handleOrderCurrentChange" :page-size="order_limit" />
            </div>
        </el-main>
        <el-dialog title="订单详情" :visible.sync="dialogOrder" width="60%">
            <el-descriptions class="margin-top" :column="1" border>
                <el-descriptions-item label="订单编号" :labelStyle="{ width: '160px' }">
                    {{ order_detail.order_id }}
                </el-descriptions-item>
                <el-descriptions-item label="商品信息">
                    <el-image style="width: 100px; height: 100px;border-radius: 10px;"
                        :src="order_detail.product.carousel_images[0]" fit="cover"></el-image>
                    <div class="text">
                        {{ order_detail.product.name }}
                    </div>
                    <div class="text">
                        购买数量x{{ order_detail.quantity }}
                    </div>
                </el-descriptions-item>
                <el-descriptions-item label="总价">
                    {{ order_detail.amount }}
                </el-descriptions-item>
                <el-descriptions-item label="收货人">
                    {{ order_detail.address.nickname }}
                </el-descriptions-item>
                <el-descriptions-item label="联系电话">
                    {{ order_detail.address.phone }}
                </el-descriptions-item>
                <el-descriptions-item label="联系地址">
                    {{ order_detail.address.address }}
                </el-descriptions-item>
                <el-descriptions-item label="订单备注" v-if="order_detail.remark">
                    {{ order_detail.remark }}
                </el-descriptions-item>
                <el-descriptions-item label="购买时间">
                    {{ order_detail.created_at }}
                </el-descriptions-item>
                <el-descriptions-item label="订单状态">
                    <el-tag type="danger" v-if="order_detail.status == 0">
                        待付款
                    </el-tag>
                    <el-tag type="primary" v-if="order_detail.status == 1">
                        待发货
                    </el-tag>
                    <el-tag type="success" v-if="order_detail.status == 2">
                        待收货
                    </el-tag>
                    <el-tag type="info" v-if="order_detail.status == 3">
                        已发货
                    </el-tag>
                    <el-tag type="warning" v-if="order_detail.status == 4">
                        回收审核
                    </el-tag>
                    <el-tag type="success" v-if="order_detail.status == 5">
                        回收成功
                    </el-tag>
                    <el-tag type="danger" v-if="order_detail.status == 6">
                        拒绝回收
                    </el-tag>
                    <el-tag type="danger" v-if="order_detail.status == 7">
                        已取消
                    </el-tag>
                    <el-tag type="success" v-if="order_detail.status == 10">
                        已完成
                    </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="物流信息" v-if="order_detail.status == 3">
                    <div class="text">
                        快递公司: {{ order_detail.delivery_company }}
                    </div>
                    <div class="text">
                        物流单号: {{ order_detail.delivery_id }}
                    </div>
                </el-descriptions-item>
                <el-descriptions-item label="操作"
                    v-if="order_detail.status == 0 || order_detail.status == 1 || order_detail.status == 4 || order_detail.status == 3">
                    <el-button type="primary" v-if="order_detail.status == 1 || order_detail.status == 3"
                        @click="dialogShipment = true">订单发货</el-button>
                    <el-button type="warning" @click="order_status(7)"
                        v-if="order_detail.status == 0 || order_detail.status == 1 || order_detail.status == 3">取消订单</el-button>
                    <el-button type="success" v-if="order_detail.status == 4" @click="order_status(1)">确认回收</el-button>
                    <el-button type="danger" v-if="order_detail.status == 4" @click="order_status(2)">拒绝回收</el-button>
                </el-descriptions-item>
            </el-descriptions>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogOrder = false">关闭</el-button>
            </div>
        </el-dialog>

        <el-dialog title="订单发货" :visible.sync="dialogShipment" width="30%">
            <el-form>
                <el-form-item label="快递名称" prop="deliverer">
                    <el-input v-model="deliverer_data.deliverer" placeholder="请输入快递名称"></el-input>
                </el-form-item>
                <el-form-item label="快递单号" prop="deliverer">
                    <el-input v-model="deliverer_data.deliverer_id" placeholder="请输入快递单号"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitShipment">确定</el-button>
                <el-button @click="dialogShipment = false">取消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
let that = null
import { getOrderList, getOrderDetail, setOrderStatus, getOrderStatusOptions, setOrderDelivery, batchStatus } from "@/api/order";
export default {
    data() {
        return {
            order_list: [],
            order_page: 1,
            order_limit: 20,
            OrderTotal: 0,
            dialogOrder: false,
            RejectId: 0,
            order_remark: '',
            status: "",
            username: "",
            status_list: [],
            search_switch: false,
            search: "",
            order_detail: {
                product: {
                    name: '',
                    carousel_images: []
                },
                address: {}
            },
            deliverer_data: {
                deliverer: '',
                deliverer_id: ''
            },
            dialogShipment: false
        }
    },
    created() {
        that = this
        that.get_list()
        that.get_status()
    },
    watch: {
        dialogShipment: {
            handler(newVal, oldVal) {
                if (!newVal) {
                    that.deliverer_data.deliverer = ""
                    that.deliverer_data.deliverer_id = ""
                }
            },
            deep: true
        }
    },
    methods: {
        submitShipment() {
            if (that.deliverer_data.deliverer == '') {
                that.$message({
                    message: '请输入快递名称',
                    type: 'warning'
                })
                return
            }
            if (that.deliverer_data.deliverer_id == '') {
                that.$message({
                    message: '请输入快递单号',
                    type: 'warning'
                })
                return
            }
            that.$confirm('是否确认发货?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                let data = {
                    id: that.order_detail.id,
                    order_id: that.order_detail.order_id,
                    delivery_company: that.deliverer_data.deliverer,
                    delivery_id: that.deliverer_data.deliverer_id,
                }
                setOrderDelivery(data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '操作成功',
                            type: 'success'
                        })
                        that.dialogShipment = false
                        that.order_detail = res.data
                        that.get_list()
                    }
                })
            })
        },
        order_status(status) {
            if (status == 7) {
                let data = {}
                data.id = that.order_detail.id
                data.status = 7
                data.order_id = that.order_detail.order_id
                batchStatus(data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '操作成功',
                            type: 'success'
                        })
                        that.dialogOrder = false
                        that.get_list()
                    }
                })
                return
            }
            let text = status == 1 ? '确认回收' : '拒绝回收'
            that.$confirm('确定' + text + '吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                let data = {
                    id: that.order_detail.id,
                    order_id: that.order_detail.order_id,
                    status: status == 1 ? 5 : 6
                }
                setOrderStatus(data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '操作成功',
                            type: 'success'
                        })
                        that.dialogOrder = false
                        that.get_list()
                    }
                })
                console.log(data)
            })
        },
        get_status() {
            getOrderStatusOptions().then((res) => {
                if (res.status == 200) {
                    const statusData = res.data;
                    const formattedList = [];
                    for (const [key, value] of Object.entries(statusData)) {
                        formattedList.push({
                            id: parseInt(key),
                            name: value
                        });
                    }
                    that.status_list = formattedList;
                }
            })
        },
        clearSearch() {
            that.status = ""
            that.username = ""
            that.search_switch = false
            that.get_list()
        },
        handleOrderCurrentChange(val) {
            that.order_page = val
            that.get_list()
        },
        get_list() {
            let data = {}
            data.page = that.order_page
            data.limit = that.order_limit
            data.status = that.status
            data.username = that.username
            // data.search = that.search
            getOrderList(data).then((res) => {
                if (res.status == 200) {
                    that.order_list = res.data
                    that.OrderTotal = res.pagination.total
                    if (that.status != "") {
                        that.search_switch = true
                    }

                }
            })
        },

        handleOrder(row, type) {
            console.log(row)
            let data = {}
            data.id = row.id
            getOrderDetail(data).then((res) => {
                if (res.status == 200) {
                    that.order_detail = res.data
                    that.dialogOrder = true
                }
            })
        },
        // submitShipment() {
        //     let data = {
        //         id: that.RejectId,
        //         remark: that.order_remark,
        //         status: 2
        //     }
        //     reviewOrder(data).then((res) => {
        //         if (res.status == 200) {
        //             that.$message({
        //                 message: '操作成功',
        //                 type: 'success'
        //             })
        //             that.dialogOrder = false
        //             that.get_list()
        //         }
        //     })
        // },
    }


}
</script>

<style lang="scss" scoped></style>