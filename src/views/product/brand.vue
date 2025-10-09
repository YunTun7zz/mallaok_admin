<template>
    <div class="container">
        <el-main>
            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true">添加品牌</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="品牌编号" align="center" />
                <el-table-column prop="name" label="品牌名称" align="center" />
                <el-table-column prop="name" label="品牌图片" align="center">
                    <template slot-scope="scope">
                        <el-image :src="scope.row.image" style="width: 80px;" fit="fill"
                            :preview-src-list="[scope.row.image]" />
                    </template>
                </el-table-column>
                <el-table-column prop="sort" label="排序" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" size="mini" @click="editBrand(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" @click="deleteBrand(scope.row)">删除</el-button>

                    </template>
                </el-table-column>
            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
                    @current-change="handleCurrentChange" :page-size="limit" />

            </div>
        </el-main>

        <el-dialog :title="form_data.id ? '编辑品牌' : '添加品牌'" :visible.sync="dialogFormVisible">
            <el-form :model="form_data">
                <el-form-item label="品牌名称" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.name" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="品牌排序" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.sort" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="品牌图片" :label-width="formLabelWidth" required>
                    <el-upload class="avatar-uploader" :headers="{ 'Authorization': 'Bearer ' + token }"
                        :action="base_url + `/api/super/upload`" :show-file-list="false"
                        :on-success="handleAvatarSuccess">
                        <img v-if="form_data.image" :src="form_data.image" class="avatar">
                        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                    </el-upload>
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
import { getBrands, addBrand, editBrand, deleteBrand } from '@/api/product'
import { getToken } from "@/utils/auth";

export default {
    data() {
        return {
            list: [],
            form_data: {
                name: "",
                url: "",
                image: "",
                sort: 10

            },
            page: 1,
            limit: 20,
            total: 0,

            dialogFormVisible: false,
            formLabelWidth: '100px',
            base_url: process.env.VUE_APP_BASE_API,
            token: getToken()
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
        editBrand(row) {
            that.form_data = row
            that.dialogFormVisible = true
        },
        deleteBrand(row) {
            that.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                deleteBrand(row.id).then((res) => {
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
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },

        handleCurrentChange(e) {
            that.page = e
            that.get_list()
        },
        submit_category() {
            if (!that.form_data.name) {
                that.$message({
                    message: '请输入品牌名称',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.image) {
                that.$message({
                    message: '请上传品牌图片',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.sort) {
                that.$message({
                    message: '请输入品牌排序',
                    type: 'warning'
                })
                return
            }
            if (isNaN(that.form_data.sort)) {
                that.$message({
                    message: '品牌排序必须是数字',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.sort < 0) {
                that.$message({
                    message: '品牌排序必须大于等于 0',
                    type: 'warning'
                })
                return
            }

            if (that.form_data.id) {
                editBrand(that.form_data).then((res) => {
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
                addBrand(that.form_data).then((res) => {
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
            getBrands(data).then((res) => {
                that.list = res.data
                that.total = res.pagination.total
            })

        },
        handleAvatarSuccess(res, file) {
            console.log(res)
            if (res.status == 200) {
                this.$message({
                    message: '上传成功',
                    type: 'success'
                })
                that.form_data.image = res.data.path
            }
        },
        beforeAvatarUpload(file) {
            const isJPG = file.type === 'image/jpeg';
            const isPNG = file.type === 'image/png';
            const isValidFormat = isJPG || isPNG;
            const isLt2M = file.size / 1024 / 1024 < 2;

            if (!isValidFormat) {
                this.$message.error('上传头像图片只能是 JPG 或 PNG 格式!');
            }
            if (!isLt2M) {
                this.$message.error('上传头像图片大小不能超过 2MB!');
            }
            return isValidFormat && isLt2M;
        },

    }


}
</script>

<style lang="scss" scoped>
.product-image {
    width: 80px;
}
</style>