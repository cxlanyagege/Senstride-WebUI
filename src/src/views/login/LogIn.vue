<template>
  <div>
    <Banner />
  </div>
  <div class="login-container">
    <div class="login-card">
      <h2>Log in</h2>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <input
            type="text"
            v-model="username"
            placeholder="Account Number/Username"
            required
          />
        </div>

        <div class="form-group password-group" style="position: relative;">
          <input
            placeholder="Enter password"
            :type="showPassword ? 'text' : 'password'"
            class="input"
            v-model="password"
            required
            style="padding-right: 40px;"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            style="
              position: absolute;
              top: 50%;
              right: 10px;
              transform: translateY(-50%);
              background: none;
              border: none;
              cursor: pointer;
            "
          >
            <img
              :src="passwordIcon"
              alt="Toggle visibility"
              style="width: 20px; height: 20px;"
            />
          </button>
        </div>

        <div class="form-check">
          <input type="checkbox" id="remember" />
          <label for="remember">Remember me</label>
        </div>

        <button type="submit" class="btn-primary">Log in</button>

        <div class="links">
          <router-link to="/forgotpw">Forgot my password</router-link>
        </div>

        <p class="bottom-text" style="margin-top: 5%; color: #adadad;">
          Don't have an account?
          <router-link class="back" to="/userroleselect">Go to Register</router-link>
        </p>
      </form>

      <div class="back">
        <router-link to="/" style="color: grey">< Back to homepage</router-link>
      </div>
    </div>
  </div>
</template>

<script scoped>
import eyeOpen from '@/components/icons/visible.png';
import eyeClosed from '@/components/icons/eye.png';
import Banner from '@/components/Banner.vue';
import axios from 'axios';
import { postAction } from '@/api/manage.js';

export default {
  name: 'Login',
  components: {
    Banner,
  },
  data() {
    return {
      showPassword: false,
      password: '',
      username: '',
    };
  },
  computed: {
    passwordIcon() {
      return this.showPassword ? eyeOpen : eyeClosed;
    },
  },  methods: {
    async handleLogin() {
      try {
        // 使用postAction而不是直接使用axios，以便使用mockBackend
        const email = `${this.username}@example.com`;
        const response = await postAction('/login', {
          email: email, // mockBackend期望email而不是username
          password: this.password,
        });

        // Save token and user info as needed
        localStorage.setItem('token', response.data.token);
        // 保存当前用户的email，用于获取个人资料
        localStorage.setItem('currentUserEmail', email);
        // 保存用户角色
        localStorage.setItem('userRole', response.data.userRole);

        // 获取重定向路径
        let redirectPath = this.$route.query.redirect;
        
        // 如果没有指定重定向路径，根据用户角色确定仪表板路径
        if (!redirectPath) {
          const userRole = response.data.userRole || 'user';
            // 根据角色选择不同的仪表板
          switch (userRole) {
            case 'clinician':
            case 'admin':
              redirectPath = '/clinician'; // 医生和管理员都进入clinician仪表板
              break;            case 'user':
            default:
              // 检查当前用户是否已经填写过风险评估表单
              const userEmail = this.username + '@example.com'; // 完整的email
              const userProfiles = JSON.parse(localStorage.getItem('mock-user-profiles') || '{}');
              const userProfile = userProfiles[userEmail];
              
              // 只检查当前用户的风险评估状态
              if (userProfile && userProfile.riskAnswers) {
                redirectPath = '/patient'; // 用户已填写过表单，直接进入患者仪表板
              } else {
                redirectPath = '/prescreenform'; // 用户未填写过表单，需要先填写风险评估表单
              }
              break;
          }
        }
        
        // Redirect to the specified path
        this.$router.push(redirectPath);
      } catch (error) {
        console.error('Login failed:', error);
        alert('Invalid username or password!');
      }
    },
  },
};
</script>

<style scoped>
.header {
  position: relative;
  height: 5vh;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f1f1f1;
}

.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 95vh;
  background-color: #eaeaea;
}

.back {
  font-size: 0.7rem;
  color: grey;
}

.back:hover {
  text-decoration: underline;
}

.login-card h2 {
  font-size: 1.5rem;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}

.form-group {
  margin-bottom: 15px;
  position: relative;
}

input[type='email'],
input[type='password'],
input[type='text'] {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 1rem;
}

.password-group {
  display: flex;
  align-items: center;
}

.password-group input {
  padding-right: 40px;
}

.toggle-password {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #666;
}

.form-check {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.form-check input {
  margin-right: 10px;
  accent-color: rgb(33, 33, 69);
}

.btn-primary {
  background-color: #2d6596;
  color: white;
  padding: 12px;
  width: 100%;
  border: none;
  border-radius: 30px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 10px;
}

.btn-primary:hover {
  background-color: #042f56;
}

.links {
  display: flex;
  justify-content: center;
  font-size: 0.7rem;
  margin-top: 15px;
}

.links a {
  color: #333;
  text-decoration: underline;
}

.links a:hover {
  color: #042f56;
}

.divider {
  text-align: center;
  margin: 30px 0;
  position: relative;
}

.divider::before,
.divider::after {
  content: '';
  height: 1px;
  background: #ccc;
  position: absolute;
  top: 50%;
  width: 45%;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.divider span {
  background: white;
  padding: 0 10px;
  color: #777;
}

.note {
  font-size: 0.85rem;
  color: #555;
  text-align: center;
  margin: 15px 0;
}

.bottom-text {
  font-size: 0.9rem;
  text-align: center;
  margin-top: 10px;
}

.bottom-text a {
  color: #adadad;
  text-decoration: underline;
}

.bottom-text a:hover {
  color: #042f56;
}

@media (max-width: 800px) {
  .login-card {
    background-color: white;
    border-radius: 12px;
    width: 80vw;
    height: 50%;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    padding: 4%;
    min-height: 450px;
  }

  form {
    margin-top: 10%;
  }
}

@media (min-width: 801px) {
  .login-card {
    background-color: white;
    border-radius: 12px;
    width: 35vw;
    height: 70%;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    padding: 4%;
    min-width: 300px;
    min-height: 450px;
  }

  form {
    margin-top: 15%;
  }
}
</style>