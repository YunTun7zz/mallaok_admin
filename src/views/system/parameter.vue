<template>
    <div class="container">
        <div class="content">
            <el-main>
                <el-form ref="form" :model="form_data" label-width="80px" style="width: 400px;">
                    <el-form-item label="客服链接">
                        <el-input v-model="form_data.server_link"></el-input>
                    </el-form-item>
                    <el-form-item label="联系地址">
                        <el-input v-model="form_data.address"></el-input>
                    </el-form-item>
                    <el-form-item label="电子邮箱">
                        <el-input v-model="form_data.email"></el-input>
                    </el-form-item>
                    <el-form-item label="联系电话">
                        <el-input v-model="form_data.phone"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="onSubmit">立即保存</el-button>
                    </el-form-item>
                </el-form>
            </el-main>
        </div>
    </div>
</template>

<script>
let that = null
import { getConfigs, addConfig } from '@/api/config'
export default {
    data() {
        return {
            list: [],
            form_data: {
                server_link: '',
                address: "",
                email: "",
                phone: "",
            }
        }
    },
    created() {
        that = this
        that.get_config()
    },
    methods: {
        onSubmit() {
            addConfig(that.form_data).then((res) => {
                if (res.status == 200) {
                    that.$message({
                        message: '添加成功',
                        type: 'success'
                    })
                    that.get_config()
                }
            })
        },
        get_config() {
            getConfigs().then((res) => {
                if (res.status == 200) {
                    res.data.forEach((item) => {
                        if (item.label == "客服链接") {
                            that.form_data["server_link"] = item.value
                        }
                        if (item.label == "联系地址") {
                            that.form_data["address"] = item.value
                        }
                        if (item.label == "电子邮箱") {
                            that.form_data["email"] = item.value
                        }
                        if (item.label == "联系电话") {
                            that.form_data["phone"] = item.value
                        }


                    })
                    console.log(that.form_data)
                    // that.form_data = res.data
                }
            })
        }

    }


}
</script>

<style lang="scss" scoped>
.container {
    padding-top: 20px;
}

.content {
    background-color: #fff;
    margin: 20px;
}
</style>