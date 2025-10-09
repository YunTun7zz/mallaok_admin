<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true">添加角色</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="ID" align="center" />
                <el-table-column prop="name" label="角色名称" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="允许权限" align="center">
                    <template slot-scope="scope" v-if="scope.row.id != 1">
                        <div class="tag" style="display: flex;align-items: center;flex-wrap: wrap;">
                            <el-tag style="margin: 5px;" v-for="item in permissions" :key="item" type="primary">{{ item
                                }}</el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="updated_at" label="禁止权限" align="center">
                    <template slot-scope="scope" v-if="scope.row.id != 1">
                        <el-tag v-for="item in NoPermission" :key="item" type="danger">{{ item }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="updated_at" label="操作" align="center" v-if="false">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="edit(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="del(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-main>
        <el-dialog :title="form_data.id ? '编辑角色' : '添加角色'" :visible.sync="dialogFormVisible">
            <el-form :model="form_data">
                <el-form-item label="角色名称" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.name" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="submit_category">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
let that = null
import { getGroups, addGroup, updateGroup, delGroup } from "@/api/role";
export default {
    data() {
        return {
            list: [],
            permissions: ['会员管理', "生成订单", '工单管理', '订单管理', '财务管理', '提现管理', '订单回收'],
            NoPermission: ['会员代理设置'],
            dialogFormVisible: false,
            formLabelWidth: '100px',
            form_data: {
                name: "",
                status: 1
            }
        }
    },
    dialogFormVisible: {
        handler(newVal, oldVal) {
            if (!newVal) {
                that.form_data = {
                    name: "",
                    status: 1
                }
            }
        },
        deep: true
    },
    created() {
        that = this
        that.get_list()
    },
    methods: {
        del(e) {
            delGroup(e.id).then((res) => {
                if (res.status == 200) {
                    that.$message({
                        message: '删除成功',
                        type: 'success'
                    })
                    that.get_list()
                }
            })

        },
        edit(e) {
            that.form_data = e
            that.dialogFormVisible = true
            console.log(e)
        },
        get_list() {
            getGroups().then((res) => {
                that.list = res.data
            })
        },
        submit_category() {
            if (!that.form_data.name) {
                that.$message({
                    message: '请输入角色名称',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.id) {
                updateGroup(that.form_data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '编辑成功',
                            type: 'success'
                        })
                        that.dialogFormVisible = false
                        that.get_list()
                    }
                })
                return
            }
            addGroup(that.form_data).then((res) => {
                if (res.status == 200) {
                    that.$message({
                        message: '添加成功',
                        type: 'success'
                    })
                    that.dialogFormVisible = false
                    that.get_list()
                }
            })
        },
    }
}
</script>

<style lang="scss" scoped></style>