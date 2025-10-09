<template>
  <div class="container">
    <el-main>
      <div class="top_bar">
        <el-button type="primary" @click="dialogFormVisible = true">添加图片</el-button>
      </div>

      <el-table :data="list" style="width: 100%">
        <el-table-column prop="id" label="ID" align="center" />
        <el-table-column prop="name" label="标题" align="center" />
        <el-table-column prop="url" label="链接" align="center">
          <template slot-scope="scope">
            <el-link :href="scope.row.url" target="_blank" type="primary">点击预览</el-link>

          </template>
        </el-table-column>
        <el-table-column prop="image" label="图片" align="center">
          <template slot-scope="scope">
            <!-- <img :src="scope.row.image" alt="" width="100px" height="100px" style="border-radius: 10px;"> -->
            <el-image :src="scope.row.image" style="width: 100px;height: 100px;border-radius: 10px;" fit="fill"
              :preview-src-list="[scope.row.image]" />
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" align="center" />
        <el-table-column prop="created_at" label="创建时间" align="center" />
        <el-table-column prop="updated_at" label="更新时间" align="center" />
        <el-table-column prop="action" label="操作" align="center">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="edit_advert(scope.row)">编辑</el-button>
            <el-button type="danger" size="mini" @click="delete_advert(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
          @current-change="handleCurrentChange" :page-size="limit" />

      </div>
    </el-main>

    <el-dialog title="添加图片" :visible.sync="dialogFormVisible">
      <el-form :model="form_data">
        <el-form-item label="图片名称" :label-width="formLabelWidth" required>
          <el-input v-model="form_data.name" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="点击跳转地址" :label-width="formLabelWidth">
          <el-input v-model="form_data.url" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="排序" :label-width="formLabelWidth" required>
          <el-input v-model="form_data.sort" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="图片" :label-width="formLabelWidth" required>
          <el-upload class="avatar-uploader" :headers="{ 'Authorization': 'Bearer ' + token }"
            :action="base_url + `/api/super/upload`" :show-file-list="false" :on-success="handleAvatarSuccess">
            <img v-if="form_data.image" :src="form_data.image" class="avatar">
            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submit_advert">确 定</el-button>

      </div>
    </el-dialog>
  </div>
</template>

<script>
let that = null
import { getAdverts, save_advert, updateAdvert, deleteAdvert } from '@/api/adverts'
import { getToken } from "@/utils/auth";

export default {
  data() {
    return {
      list: [],
      page: 1,
      limit: 20,
      total: 0,
      dialogFormVisible: false,
      formLabelWidth: '100px',
      base_url: process.env.VUE_APP_BASE_API,
      form_data: {
        name: "",
        type: "banner",
        position: "index",
        url: "",
        image: "",
        status: 1,
        sort: 10
      },
      token: getToken()
    }
  },
  created() {
    that = this
    that.get_list()
  },
  methods: {
    edit_advert(e) {
      that.form_data = e
      that.dialogFormVisible = true
    },
    delete_advert(id) {
      that.$confirm('确定删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteAdvert(id).then((res) => {
          if (res.status == 200) {
            this.$message({
              message: '删除成功',
              type: 'success'
            })
            that.get_list()
          }
        })
      })
    },


    get_list() {
      const data = {}
      data['page'] = that.page
      data['limit'] = that.limit
      data['type'] = "banner"

      getAdverts(data).then((res) => {
        that.list = res.data
        that.total = res.pagination.total
      })
    },
    handleCurrentChange(e) {
      that.page = e
      that.get_list()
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
    submit_advert() {
      if (that.form_data.name == "") {
        that.$message.error('请输入图片名称')
        return
      }
      if (that.form_data.sort == "") {
        that.$message.error('请输入排序')
        return
      }

      // if (that.form_data.url == "") {
      //   that.$message.error('请输入点击跳转地址')
      //   return
      // }

      if (that.form_data.image == "") {
        that.$message.error('请上传图片')
        return
      }
      if (that.form_data.id) {
        updateAdvert(that.form_data).then((res) => {
          if (res.status == 200) {
            this.$message({
              message: '更新成功',
              type: 'success'
            })
            that.dialogFormVisible = false
            that.get_list()
          }
        })
      } else {
        save_advert(that.form_data).then((res) => {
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
}

</script>

<style lang="scss" scoped>
.container {}
</style>
