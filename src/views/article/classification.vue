<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true">添加分类</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="分类编号" align="center" />
                <el-table-column prop="name" label="分类名称" align="center" />
                <el-table-column prop="sort" label="排序" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="edit_category(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="delete_category(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
                    @current-change="handleCurrentChange" :page-size="limit" />
            </div>
        </el-main>

        <el-dialog :title="form_data.id ? '编辑分类' : '添加分类'" :visible.sync="dialogFormVisible">
            <el-form :model="form_data">
                <el-form-item label="分类名称" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.name" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="分类排序" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.sort" autocomplete="off"></el-input>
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
import { getCategories, addCategory, editCategory, deleteCategory } from '@/api/article'


export default {
    data() {
        return {
            list: [],
            form_data: {
                name: "",
                status: 1,
                sort: 10

            },
            page: 1,
            limit: 20,
            total: 0,

            dialogFormVisible: false,
            formLabelWidth: '100px',
            base_url: process.env.VUE_APP_BASE_API,
        }
    },
    watch: {
        dialogFormVisible: {
            handler(newVal, oldVal) {
                if (!newVal) {
                    that.form_data = {
                        name: "",
                        url: "",
                        image: "",
                        sort: 10
                    }
                }
            },
            deep: true
        }
    },
    created() {
        that = this
        that.get_list()
    },
    methods: {
        edit_category(row) {
            that.form_data = row
            that.dialogFormVisible = true
        },
        delete_category(row) {
            that.$confirm('确定删除分类吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                deleteCategory(row).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '删除成功',
                            type: 'success'
                        })
                        that.get_list()
                    }
                })
            })
        },

        handleCurrentChange(e) {
            that.page = e
            that.get_list()
        },
        submit_category() {
            if (!that.form_data.name) {
                that.$message({
                    message: '请输入分类名称',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.sort) {
                that.$message({
                    message: '请输入分类排序',
                    type: 'warning'
                })
                return
            }
            if (isNaN(that.form_data.sort)) {
                that.$message({
                    message: '分类排序必须是数字',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.sort < 0) {
                that.$message({
                    message: '分类排序必须大于等于 0',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.id) {
                editCategory(that.form_data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '编辑成功',
                            type: 'success'
                        })
                        that.dialogFormVisible = false
                        that.get_list()
                    }
                })
            } else {
                addCategory(that.form_data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '添加成功',
                            type: 'success'
                        })
                        that.dialogFormVisible = false
                        that.get_list()
                    }
                })
            }
        },

        get_list() {
            let data = {}
            data.page = that.page
            data.limit = that.limit
            console.log(data)
            getCategories(data).then((res) => {
                that.list = res.data
                that.total = res.pagination.total
            })
        },
    }
}
</script>