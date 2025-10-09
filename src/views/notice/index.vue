<template>
  <div class="container">
    <el-main>
      <div class="top_bar">
        <el-button type="primary" @click="dialogFormVisible = true">添加公告</el-button>
      </div>

      <el-table :data="list" style="width: 100%">
        <el-table-column prop="id" label="ID" align="center" />
        <el-table-column prop="name" label="标题" align="center" />
        <el-table-column prop="sort" label="排序" align="center" />
        <el-table-column prop="created_at" label="创建时间" align="center" />
        <el-table-column prop="updated_at" label="更新时间" align="center" />
        <el-table-column prop="action" label="操作" align="center">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="edit_advert(scope.row)">编辑</el-button>
            <el-button type="danger" size="mini" @click="delete_advert(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination background layout="total, prev, pager, next, jumper" :total="total"
          @current-change="handleCurrentChange" :page-size="limit" />

      </div>
    </el-main>

    <el-dialog title="添加公告" :visible.sync="dialogFormVisible">
      <el-form :model="form_data">
        <el-form-item label="公告名称" :label-width="formLabelWidth" required>
          <el-input v-model="form_data.name" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="排序" :label-width="formLabelWidth" required>
          <el-input v-model="form_data.sort" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="公告内容" :label-width="formLabelWidth" required>
          <wang-editor v-model="form_data.content" :height="600" :uploadImgServer="base_url + `/api/super/upload`" />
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
import WangEditor from '@/components/WangEditor'
import { getAdverts, save_advert, updateAdvert, deleteAdvert } from '@/api/adverts'

export default {
  components: {
    WangEditor
  },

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
        type: "notice",
        position: "index",
        content: "",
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
    dialogFormVisible(val) {
      if (!val) {
        that.form_data = {
          name: "",
          type: "notice",
          position: "index",
          content: "",
          status: 1,
          sort: 10
        }
      }
    }
  },
  methods: {
    edit_advert(row) {
      that.form_data = row
      that.dialogFormVisible = true
    },
    delete_advert(row) {
      that.$confirm('确定删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteAdvert(row.id).then((res) => {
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

    get_list() {
      const data = {}
      data['page'] = that.page
      data['limit'] = that.limit
      data['type'] = "notice"
      getAdverts(data).then((res) => {
        that.list = res.data
        that.total = res.pagination.total
      })
    },
    handleCurrentChange(e) {
      that.page = e
      that.get_list()
    },
    submit_advert() {
      if (that.form_data.name == "") {
        that.$message.error('请输入公告名称')
        return
      }
      if (that.form_data.sort == "") {
        that.$message.error('请输入排序')
        return
      }
      if (that.form_data.content == "") {
        that.$message.error('请输入公告内容')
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
.container {
  background-color: #f1f1ed;
  min-height: 100vh;

  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 20px;
  }
}
</style>

<style>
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
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
