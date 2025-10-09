<template>
    <div class="container">
        <el-main>
            <div class="top_bar" v-if="personal.group_id == 1">
                <el-button type="primary" @click="dialogFormVisible = true">添加管理员</el-button>
            </div>
            <el-table :data="list" style="width: 100%">
                <el-table-column prop="id" label="ID" align="center" />
                <el-table-column prop="username" label="用户名" align="center" />
                <el-table-column prop="group.name" label="角色名称" align="center" />
                <el-table-column prop="invite_code" label="邀请码" align="center" />
                <el-table-column prop="created_at" label="创建时间" align="center" />
                <el-table-column prop="updated_at" label="更新时间" align="center" />
                <el-table-column prop="updated_at" label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button type="primary" v-if="personal.group_id == 1 || scope.row.id == personal.id"
                            size="mini" @click="edit(scope.row)">编辑</el-button>
                        <el-button type="danger" size="mini" v-if="personal.group_id == 1"
                            @click="del(scope.row)">删除</el-button>
                    </template>
                </el-table-column>

            </el-table>
        </el-main>
        <el-dialog title="添加管理员" :visible.sync="dialogFormVisible" width="50%">
            <el-form :model="form_data" ref="form" label-width="120px">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="form_data.username" placeholder="请输入用户名" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="form_data.password" placeholder="请输入密码" />
                </el-form-item>
                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="form_data.nickname" placeholder="请输入昵称" />
                </el-form-item>
                <el-form-item label="绑定会员" prop="user_id">
                    <el-input v-model="form_data.user_id" />
                </el-form-item>
                <el-form-item label="角色" prop="group_id">
                    <el-select v-model="form_data.group_id" placeholder="请选择角色">
                        <el-option v-for="item in groups" :label="item.name" :value="item.id" :key="item.id" />
                    </el-select>
                </el-form-item>
                <template v-if="!form_data.google2fa_enabled">
                    <el-form-item label="Authenticator" prop="google2fa">
                        <div class="er_code" style="display: flex;align-items: flex-start;">
                            <el-button type="primary" @click="get_code">生成二维码</el-button>
                        </div>
                    </el-form-item>
                    <el-form-item label="验证码" prop="google2fa">
                        <div class="er_code" style="display: flex;align-items: flex-start;">
                            <el-input v-model="google_code" placeholder="请输入验证码" style="width: 200px;" />
                            <el-button type="primary" @click="set_enable">立即绑定</el-button>
                        </div>
                    </el-form-item>
                </template>
                <template v-else>
                    <el-form-item label="Authenticator" prop="google2fa">
                        <el-input v-model="google_code" placeholder="请输入验证码" style="width: 200px;" />
                        <el-button type="danger" @click="del_code">解除绑定</el-button>
                    </el-form-item>
                </template>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submit_form('form')">确定</el-button>
                <el-button @click="dialogFormVisible = false">取消</el-button>
            </div>
        </el-dialog>

        <el-dialog title="Google Authenticator" :visible.sync="dialogVisible" width="30%" append-to-body>
            <div class="code" style="display: flex;align-items: center;justify-content: center;">
                <canvas ref="qrcodeCanvas"></canvas>
            </div>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">关闭</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
let that = null
import { getGroups, getAdmins, addAdmin, updateAdmin, delAdmin } from "@/api/role";
import { getStatus, generate, enable, disable } from "@/api/google";
import QRCode from 'qrcode'
export default {
    data() {
        return {
            list: [],
            dialogFormVisible: false,
            groups: [],
            form_data: {
                username: '',
                group_id: '',
                status: 1,
                password: '',
                nickname: '',
                user_id: ''
            },
            personal: {},
            dialogVisible: false,
            google_code: ""
        }
    },
    created() {
        that = this
        that.get_list()
        that.get_groups()
        let personal = localStorage.getItem('user_info')
        that.personal = JSON.parse(personal)
    },
    watch: {
        dialogFormVisible: {
            handler(newVal, oldVal) {
                if (newVal == false) {
                    that.form_data = {
                        username: '',
                        group_id: '',
                        status: 1,
                        password: '',
                        nickname: '',
                        user_id: ''
                    }
                }
            }
        }
    },

    methods: {
        del_code() {
            let data = {}
            data['code'] = that.google_code
            disable(data).then((res) => {
                if (res.status == 200) {
                    that.get_list()
                    that.dialogFormVisible = false
                    that.google_code = ""
                    that.$message({
                        message: '已成功解除',
                        type: 'success'
                    })
                }
            })
        },
        set_enable() {
            let data = {}
            data['code'] = that.google_code
            enable(data).then((res) => {
                if (res.status == 200) {
                    that.get_list()
                    that.dialogFormVisible = false
                    that.google_code = ""
                    that.$message({
                        message: '绑定成功',
                        type: 'success'
                    })
                }
            })
        },
        async generateQrCode(e) {
            try {
                // 获取canvas元素
                const canvas = this.$refs.qrcodeCanvas
                // 清空之前的内容
                const ctx = canvas.getContext('2d')
                ctx.clearRect(0, 0, canvas.width, canvas.height)
                // 生成二维码
                await QRCode.toCanvas(canvas, e, {
                    width: 200, // 二维码宽度
                    margin: 1,  // 边距
                    color: {
                        dark: '#333333', // 二维码深色部分
                        light: '#ffffff'  // 二维码浅色部分（背景）
                    }
                })

                console.log('二维码生成成功')
            } catch (error) {
                console.error('生成二维码失败:', error)
            }
        },
        get_code() {
            that.dialogVisible = true
            generate().then((res) => {
                if (res.status == 200) {
                    console.log(res.data)
                    that.generateQrCode(res.data.qr_code_url)
                }
            })
        },
        del(e) {
            that.$confirm('确定删除吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                delAdmin(e.id).then((res) => {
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
            getStatus().then((res) => {
                if (res.status == 200) {
                    console.log(res)
                }
            })
        },
        get_list() {
            getAdmins().then((res) => {
                that.list = res.data
            })
        },
        get_groups() {
            getGroups().then((res) => {
                that.groups = res.data
            })
        },
        submit_form() {
            if (!that.form_data.username) {
                that.$message({
                    message: '请输入用户名',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.password && that.form_data.id == "") {

                that.$message({
                    message: '请输入密码',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.group_id) {
                that.$message({
                    message: '请选择角色',
                    type: 'warning'
                })
                return
            }
            if (!that.form_data.nickname) {
                that.$message({
                    message: '请输入昵称',
                    type: 'warning'
                })
                return
            }
            // if (!that.form_data.user_id) {
            //     that.$message({
            //         message: '请输入会员ID',
            //         type: 'warning'
            //     })
            //     return
            // }
            if (that.form_data.id) {
                updateAdmin(that.form_data).then((res) => {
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
            addAdmin(that.form_data).then((res) => {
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