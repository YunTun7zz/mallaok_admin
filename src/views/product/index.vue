<template>
    <div class="container">
        <el-main>
            <!-- <el-button type="primary" style="margin-bottom: 20px;" @click="dialogFormVisible = true">添加商品</el-button> -->

            <div class="top_bar">
                <el-button type="primary" @click="dialogFormVisible = true" style="margin-right: 10px;">添加商品</el-button>
                <el-input style="width: 300px;margin-right: 10px;" placeholder="输入关键词搜索" v-model="search"></el-input>
                <el-select v-model="category_id" placeholder="请选择分类" style="margin-right: 10px;">
                    <el-option v-for="item in categories" :label="item.name" :value="item.id" :key="item.id" />
                </el-select>
                <el-select v-model="brand_id" placeholder="请选择品牌" style="margin-right: 10px;">
                    <el-option v-for="item in brands" :label="item.name" :value="item.id" :key="item.id" />
                </el-select>
                <el-input v-model="min_price" placeholder="最小价格" style="margin-right: 10px;width: 100px;" />
                <el-input v-model="max_price" placeholder="最大价格" style="margin-right: 10px;width: 100px;" />
                <el-select v-model="sort_value" placeholder="请选择排序方式" style="margin-right: 10px;">
                    <el-option label="默认" value="" />
                    <el-option label="价格升序" value="asc" />
                    <el-option label="价格降序" value="desc" />
                </el-select>
                <el-button type="primary" @click="get_list">立即搜索</el-button>

                <el-button type="info" v-if="search_switch" @click="clearSearch">清除搜索结果</el-button>
            </div>

            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="商品编号" align="center" />
                <el-table-column prop="name" label="商品名称" align="center" />
                <el-table-column prop="name" label="商品图片" align="center">
                    <template slot-scope="scope">
                        <el-image class="product-image" :src="scope.row.carousel_images[0]" fit="fill"
                            :preview-src-list="[scope.row.carousel_images[0]]" />
                    </template>
                </el-table-column>
                <el-table-column prop="category.name" label="商品信息" align="center">
                    <template slot-scope="scope">
                        <div class="text" v-if="scope.row.category">
                            分类名称: {{ scope.row.category.name }}
                        </div>
                        <div class="text" v-if="scope.row.brand">
                            品牌名称: {{ scope.row.brand.name }}
                        </div>
                    </template>

                </el-table-column>
                <el-table-column prop="price" label="商品价格" align="center">
                    <template slot-scope="scope">
                        <div class="text">商品价格: {{ scope.row.price }}元</div>
                        <div class="text">回收价格: {{ scope.row.recycle_price }}元</div>
                        <div class="text">佣金比例: {{ scope.row.commission_rate }}%</div>
                    </template>

                </el-table-column>
                <el-table-column prop="stock" label="商品库存" align="center" />
                <el-table-column prop="sort" label="排序" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="status" label="状态" align="center">
                    <template slot-scope="scope">
                        <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">{{ scope.row.status === 1 ? '上架' :
                            '下架' }}</el-tag>
                    </template>
                </el-table-column>

                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="success" style="margin-bottom: 10px;" size="mini"
                            @click="look_product(scope.row)">预览商品</el-button>
                        <el-button type="primary" size="mini" @click="edit_product(scope.row)">编辑商品</el-button>
                        <el-button type="info" size="mini" @click="changeStatus(scope.row, 1)"
                            v-if="scope.row.status === 0">上架商品</el-button>
                        <el-button type="warning" size="mini" @click="changeStatus(scope.row, 0)"
                            v-else>下架商品</el-button>
                        <el-button type="danger" size="mini" @click="delete_product(scope.row)">删除商品</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <div class="pagination">
                <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
                    @current-change="handleCurrentChange" :page-size="limit" />
            </div>
        </el-main>

        <el-dialog :title="form_data.id ? '编辑商品' : '添加商品'" :visible.sync="dialogFormVisible">
            <el-form :model="form_data">
                <el-form-item label="商品名称" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.name" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="商品分类" :label-width="formLabelWidth" required>
                    <el-select v-model="form_data.category_id" placeholder="请选择" filterable>
                        <el-option v-for="item in categories" :key="item.value" :label="item.name" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="商品品牌" :label-width="formLabelWidth" required>
                    <el-select v-model="form_data.brand_id" placeholder="请选择" filterable>
                        <el-option v-for="item in brands" :key="item.value" :label="item.name" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="商品价格" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.price" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="回收价格" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.recycle_price" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="佣金比例" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.commission_rate" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="商品库存" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.stock" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="商品排序" :label-width="formLabelWidth" required>
                    <el-input v-model="form_data.sort" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="商品图片" :label-width="formLabelWidth" required>
                    <div class="upload_image">
                        <div class="image_list" v-if="form_data.carousel_images.length > 0">
                            <div class="image" v-for="item, index in form_data.carousel_images" :key="index">
                                <!-- <img :src="item" class="avatar"></img> -->
                                <el-image :src="item" fit="fill" :preview-src-list="[item]" class="avatar" />
                                <div class="close" @click="remove_image(index)">
                                    <i class="el-icon-delete"></i>
                                </div>
                            </div>
                        </div>
                        <el-upload class="avatar-uploader" :headers="{ 'Authorization': 'Bearer ' + token }"
                            :action="base_url + `/api/super/upload`" :show-file-list="false"
                            :on-success="handleAvatarSuccess">
                            <i class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                    </div>
                </el-form-item>
                <el-form-item label="商品详情" :label-width="formLabelWidth" required>
                    <wang-editor v-model="form_data.description" :height="600"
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
import {
    getProducts,
    addProduct,
    editProduct,
    getCategories,
    getBrands,
    deleteProduct,
    changeStatus,
} from '@/api/product'
import { getToken } from "@/utils/auth";
import WangEditor from '@/components/WangEditor'


export default {
    components: {
        WangEditor
    },
    data() {
        return {
            list: [],
            form_data: {
                name: "",
                category_id: "",
                brand_id: "",
                price: "",
                recycle_price: "",
                commission_rate: "",
                stock: "999",
                status: 1,
                sort: "10",
                carousel_images: [],
                description: ""
            },
            page: 1,
            limit: 20,
            total: 0,
            search: "",
            category_id: "",
            dialogFormVisible: false,
            formLabelWidth: '100px',
            base_url: process.env.VUE_APP_BASE_API,
            search_switch: false,
            categories: [],
            brands: [],
            brand_id: "",
            min_price: "",
            max_price: "",
            sort_by: "price",
            sort_value: "",
            token: getToken()
        }
    },
    created() {
        that = this
        that.get_list()
        that.get_categories()
        that.get_brands()

    },
    watch: {
        dialogFormVisible: {
            handler(newVal, oldVal) {
                if (!newVal) {
                    that.form_data = {
                        name: "",
                        category_id: "",
                        brand_id: "",
                        price: "",
                        recycle_price: "",
                        commission_rate: "",
                        stock: "999",
                        status: 1,
                        sort: "10",
                        carousel_images: [],
                        description: ""
                    }
                }
            },
            deep: true
        }
    },

    methods: {
        clearSearch() {
            that.search = ""
            that.search_switch = false
            that.brand_id = ""
            that.category_id = ""
            that.min_price = ""
            that.max_price = ""
            that.sort_value = ""
            that.get_list()
        },
        changeStatus(row) {
            changeStatus({
                status: row.status == 1 ? 0 : 1
            }, row.id).then((res) => {
                if (res.status == 200) {
                    that.$message({
                        message: '操作成功',
                        type: 'success'
                    })
                    that.get_list()
                }
            })
        },
        delete_product(row) {
            that.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                deleteProduct(row.id).then((res) => {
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
        look_product(e) {
            window.open(`https://0904.cool/mallaok/#/GoodsDetails?id=${e.id}`)
        },
        edit_product(row) {
            console.log(row)
            if (row.carousel_images == null) {
                row.carousel_images = []
            }

            that.form_data = row
            that.dialogFormVisible = true
        },

        remove_image(index) {
            that.form_data.carousel_images.splice(index, 1)
        },
        get_categories() {
            let data = {}
            data.page = 1
            data.limit = 200
            getCategories(data).then((res) => {
                that.categories = res.data
            })
        },
        get_brands() {
            let data = {}
            data.page = 1
            data.limit = 200
            getBrands(data).then((res) => {
                that.brands = res.data
            })
        },
        handleCurrentChange(e) {
            that.page = e
            that.get_list()
        },
        submit_category() {
            if (!that.form_data.name) {
                that.$message({
                    message: '请输入商品名称',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.carousel_images.length) {
                that.$message({
                    message: '请上传商品图片',
                    type: 'warning'
                })
                return
            }
            if (isNaN(that.form_data.sort)) {
                that.$message({
                    message: '商品排序必须是数字',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.sort < 0) {
                that.$message({
                    message: '商品排序必须大于等于 0',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.price) {
                that.$message({
                    message: '请输入商品价格',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.recycle_price) {
                that.$message({
                    message: '请输入商品回收价格',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.commission_rate) {
                that.$message({
                    message: '请输入商品佣金比例',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.stock) {
                that.$message({
                    message: '请输入商品库存',
                    type: 'warning'
                })
                return
            }
            if (isNaN(that.form_data.stock)) {
                that.$message({
                    message: '商品库存必须是数字',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.stock < 0) {
                that.$message({
                    message: '商品库存必须大于等于 0',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.category_id) {
                that.$message({
                    message: '请选择商品分类',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.brand_id) {
                that.$message({
                    message: '请选择商品品牌',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.status) {
                that.$message({
                    message: '请选择商品状态',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.description) {
                that.$message({
                    message: '请输入商品描述',
                    type: 'warning'
                })
                return
            }
            if (that.form_data.id) {
                that.form_data.sort = that.form_data.sort == 0 ? 10 : that.form_data.sort
                editProduct(that.form_data).then((res) => {
                    if (res.status == 200) {
                        that.$message({
                            message: '更新成功',
                            type: 'success'
                        })
                        that.dialogFormVisible = false
                        that.get_list()
                    }
                })
            } else {
                addProduct(that.form_data).then((res) => {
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
            data.search = that.search
            data.category_id = that.category_id
            data.brand_id = that.brand_id
            data.min_price = that.min_price
            data.max_price = that.max_price
            data.sort_by = that.sort_by
            if (that.sort_value != "") {
                data.sort_value = that.sort_value
            }
            getProducts(data).then((res) => {
                that.list = res.data
                that.total = res.pagination.total;
                if (that.search != "" || that.category_id != "" || that.brand_id != "" || that.min_price != "" || that.max_price != "" || that.sort_value != "") {
                    that.search_switch = true
                }
            })

        },
        handleAvatarSuccess(res, file) {
            console.log(res)
            if (res.status == 200) {
                this.$message({
                    message: '上传成功',
                    type: 'success'
                })
                that.form_data.carousel_images.push(res.data.path)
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

.upload_image {
    display: flex;

    .image_list {
        display: flex;
        flex-wrap: wrap;

        .image {
            position: relative;
            margin-right: 20px;
            margin-bottom: 20px;
            position: relative;

            .close {
                position: absolute;
                right: 5px;
                top: 5px;
                width: 30px;
                height: 30px;
                line-height: 30px;
                text-align: center;
                background-color: rgba(0, 0, 0, 0.5);
                color: #fff;
                border-radius: 50%;
            }
        }
    }
}


.avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.avatar-uploader .el-upload:hover {
    border-color: #409EFF;
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 120px;
    height: 120px;
    line-height: 120px;
    text-align: center;
}

.avatar {
    width: 120px;
    height: 120px;
    display: block;
}
</style>