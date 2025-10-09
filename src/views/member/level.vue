<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true">添加会员等级</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="ID" align="center" />
                <el-table-column prop="name" label="等级名称" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="edit(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="del(scope.row)">删除</el-button>
                    </template>
                </el-table-column>

            </el-table>
        </el-main>
        <el-dialog title="添加管理员" :visible.sync="dialogFormVisible" width="50%">
            <el-form :model="form_data" ref="form" label-width="120px">
                <el-form-item label="等级名称" prop="name">
                    <el-input v-model="form_data.name" />
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submit_form('form')">确定</el-button>
                <el-button @click="dialogFormVisible = false">取消</el-button>
            </div>
        </el-dialog>

    </div>
</template>

<script>
let that = null
import { getMemberLevels, addLevel, deleteLevel, updateLevel } from "@/api/member";
export default {
    data() {
        return {
            list: [],
            dialogFormVisible: false,
            groups: [],
            form_data: {
                name: '',
                status: 1,
                sort: 10
            }
        }
    },
    created() {
        that = this
        that.get_list()
    },
    watch: {
        dialogFormVisible: {
            handler(newVal, oldVal) {
                if (newVal == false) {
                    that.form_data = {
                        name: '',
                        status: 1,
                        sort: 10
                    }
                }
            }
        }
    },

    methods: {
        del(e) {
            that.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                deleteLevel(e).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '删除成功',
                            type: 'success'
                        })
                        that.get_list()
                    }
                })
            }).catch(() => {
                that.$message({
                    message: '已取消删除',
                    type: 'info'
                })
            })
        },
        edit(e) {
            that.form_data = e
            that.dialogFormVisible = true
        },
        get_list() {
            getMemberLevels().then((res) => {
                that.list = res.data
            })
        },
        submit_form() {
            if (!that.form_data.name) {
                that.$message({
                    message: '请输入等级名称',
                    type: 'warning'
                })
                return
            }
            console.log(that.form_data)
            if (that.form_data.id) {
                updateLevel(that.form_data).then((res) => {
                    if (res.status == 200) {
                        this.$message({
                            message: '更新成功',
                            type: 'success'
                        })
                        that.dialogFormVisible = false
                        that.get_list()
                    }
                })
                return
            }
            addLevel(that.form_data).then((res) => {
                if (res.status == 200) {
                    this.$message({
                        message: '添加成功',
                        type: 'success'
                    })
                    that.dialogFormVisible = false
                    that.get_list()
                }
            })



        }
    }
}
</script>

<style lang="scss" scoped></style>