<template>
  <div class="container">
    <el-main>
      <div class="dashboard-text">
        <el-descriptions class="margin-top" :column="1" border :labelStyle="{ width: '100px' }">
          <el-descriptions-item label="产品数量">
            {{ system.product_count }}
          </el-descriptions-item>
        </el-descriptions>
        <el-descriptions class="margin-top" :column="2" border :labelStyle="{ width: '100px' }">
          <el-descriptions-item label="会员总量">
            {{ system.user_count }}
          </el-descriptions-item>
          <el-descriptions-item label="今日注册">
            {{ system.user_today_count }}
          </el-descriptions-item>
          <el-descriptions-item label="订单总量">
            {{ system.order_count }}
          </el-descriptions-item>
          <el-descriptions-item label="今日新增">
            {{ system.order_today_count }}
          </el-descriptions-item>
          <el-descriptions-item label="总成交额">
            {{ system.total_sales }}
          </el-descriptions-item>
          <el-descriptions-item label="今日新增">
            {{ system.today_sales }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="content">
        <h2>待办事项</h2>
        <div class="flex_list">
          <div class="flex" @click="handleClick(1)">
            <div class="title">回收申请</div>
            <div class="count">{{ system.recycle_count }}</div>
          </div>
          <div class="flex" @click="handleClick(2)">
            <div class="title">提现申请</div>
            <div class="count">{{ system.withdraw_count }}</div>
          </div>
        </div>
      </div>
    </el-main>

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getDashboard } from '@/api/config'
export default {
  name: 'Dashboard',
  computed: {
    ...mapGetters([
      'name'
    ])
  },
  data() {
    return {
      system: {}
    }
  },
  created() {
    let that = this
    getDashboard().then(res => {
      console.log(res)
      if (res.code == 200) {
        that.system = res.data
      }
    })

  },
  methods: {
    handleClick(type) {
      if (type == 1) {
        this.$router.push({
          path: '/order/recycle',
          query: {
            type: type
          }
        })
      } else if (type == 2) {
        this.$router.push({
          path: '/finance/list',
          query: {
            type: type
          }
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  .content {
    background-color: #fff;
    padding: 20px;
    margin-top: 10px;

    .flex_list {
      display: flex;
      justify-content: flex-start;

      .flex {
        width: 200px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        padding: 10px;
        border-radius: 5px;
        margin-right: 10px;
        background-color: #f1f1ed;
        cursor: pointer;

        .count {
          color: #099;
          font-weight: bold;
          margin-top: 10px;
          font-size: 30px;
        }
      }
    }

  }

}
</style>
