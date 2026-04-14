<template>
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <template v-if="userStore.userInfo.token">
          <li><a href="javascript:;"><i class="iconfont icon-user">{{ userStore.userInfo.account }}</i></a></li>
          <li>
            <el-popconfirm @confirm="logout" title="确认退出吗?" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;">退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a target="_blank" :href="link">关于我们</a></li>
        </template>
        <template v-else>
          <li><a href="javascript:;" @click="loginHandle">请先登录</a></li>
          <li><a href="javascript:;" @click="helpShow">帮助中心</a></li>
          <li><a target="_blank" :href="link">关于我们</a></li>
        </template>
      </ul>
    </div>
    <!-- 登录对话框 -->
    <!-- <el-card class="login-dialog" v-if="showLoginDialog" >
      <el-row>
        <el-col :span="8">
          <img src="@/assets/images/login.png" alt="" width="500px" />
        </el-col>
        <el-col :span="14">
          <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef">
            <el-form-item  prop="username">
              <el-input v-model="loginForm.username" placeholder="用户名"></el-input>
            </el-form-item>
            <el-form-item  prop="password">
              <el-input type="password" v-model="loginForm.password" placeholder="密码" show-password></el-input>
            </el-form-item>
          </el-form>
            <span class="dialog-footer">
              <el-button @click="showLoginDialog = false">取 消</el-button>
              <el-button type="primary" @click="handleLogin">确 定</el-button>
            </span>
        </el-col>
      </el-row>
    </el-card> -->
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router';
const link = import.meta.env.VITE_APP_LINK

// 引入用户 store
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()

const router = useRouter();


const logout = () => {
  console.log('用户要退出登录了');
  userStore.logOut();
  // 退出登录业务逻辑实现
  // 1. 清除用户信息 触发 action
  // userStore.clearUserInfo()
  // 2. 跳转到登录页
  router.push('/');
};

const loginHandle = () => {
  router.push('/login');
};

const helpShow = () => {
  ElMessage.info('请拨打电话：15263726172');
};
</script>

<style scoped lang="scss">
.app-topnav {
  background: #333;
  ul {
    display: flex;
    height: 53px;
    justify-content: flex-end;
    align-items: center;
    li {
      a {
        padding: 0 15px;
        color: #cdcdcd;
        line-height: 1;
        display: inline-block;

        i {
          font-size: 14px;
          margin-right: 2px;
        }

        &:hover {
          color: $xtxColor;
        }
      }

      ~li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}

.login-dialog{
  position:absolute;
  z-index: 1000;
  left:25%;
  top:20%;
  width:50%;
}
</style>
