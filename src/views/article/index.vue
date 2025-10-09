<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true">添加文章</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="文章编号" align="center" />
                <el-table-column prop="title" label="文章名称" align="center" />
                <el-table-column prop="category.name" label="分类名称" align="center" />

                <el-table-column prop="sort" label="排序" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="edit_article(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="delete_article(scope.row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
                    @current-change="handleCurrentChange" :page-size="limit" />
            </div>
        </el-main>

        <el-dialog :title="form_data.id ? '编辑文章' : '添加文章'" :visible.sync="dialogFormVisible">
            <el-form :model="form_data">
                <el-form-item label="文章名称" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.title" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="文章排序" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.sort" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="文章分类" :label-width="formLabelWidth" required v-if="categories.length > 0">
                    <el-select v-model="form_data.category_id" placeholder="请选择">
                        <el-option v-for="item in categories" :label="item.name" :value="item.id" :key="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="文章内容" :label-width="formLabelWidth" required>
                    <wang-editor v-model="form_data.content" :height="600"
                        :uploadImgServer="base_url + `/api/super/upload`" />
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
import WangEditor from '@/components/WangEditor'
import { getCategories, addCategory, getArticles, addArticle, editArticle, deleteArticle } from '@/api/article'

export default {
    components: {
        WangEditor
    },
    data() {
        return {
            list: [],
            form_data: {
                title: "",
                status: 1,
                sort: 10,
                content: "",
                category_id: ""
            },
            page: 1,
            limit: 20,
            total: 0,

            dialogFormVisible: false,
            formLabelWidth: '100px',
            base_url: process.env.VUE_APP_BASE_API,
            categories: []
        }
    },
    watch: {
        dialogFormVisible: {
            handler(newVal, oldVal) {
                if (!newVal) {
                    that.form_data = {
                        title: "",
                        status: 1,
                        sort: 10,
                        content: "",
                        category_id: ""
                    }
                }
            },
            deep: true
        }
    },
    created() {
        that = this
        that.get_list()
        that.get_categories()
    },
    methods: {
        delete_article(row) {
            that.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                deleteArticle(row).then((res) => {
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
        edit_article(row) {
            console.log(row)
            that.form_data = row
            that.dialogFormVisible = true
        },
        handleCurrentChange(e) {
            that.page = e
            that.get_list()
        },
        submit_category() {
            if (!that.form_data.title) {
                that.$message({
                    message: '请输入文章名称',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.sort) {
                that.$message({
                    message: '请输入文章排序',
                    type: 'warning'
                })
                return
            }
            if (isNaN(that.form_data.sort)) {
                that.$message({
                    message: '文章排序必须是数字',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.sort < 0) {
                that.$message({
                    message: '文章排序必须大于等于 0',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.category_id) {
                that.$message({
                    message: '请选择文章分类',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.content) {
                that.$message({
                    message: '请输入文章内容',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.id) {
                editArticle(that.form_data).then((res) => {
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
            addArticle(that.form_data).then((res) => {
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

        get_list() {
            let data = {}
            data.page = that.page
            data.limit = that.limit
            getArticles(data).then((res) => {
                that.list = res.data
                that.total = res.pagination.total
            })
        },
        get_categories() {
            getCategories().then((res) => {
                that.categories = res.data
            })
        }

    }
}
</script>