<template>
  <div class="register-container">
    <h1>Register as {{ role }}</h1>

    <!-- Google Sign-Up -->
    <button @click="signUpWithGoogle" class="google-signup-btn">
      <img src="@/assets/google_icon.png" alt="Google Icon" class="google-icon" />
      Sign up with Google
    </button>

    <div class="divider">or</div>

    <!-- Local Registration -->
    <form @submit.prevent="registerLocally" class="register-form">
      <input v-model="name" type="text" placeholder="Name" required />
      <input v-model="username" type="text" placeholder="Username" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <input v-model="confirmPassword" type="password" placeholder="Confirm Password" required />
      <button type="submit">Register</button>
    </form>

    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
import { postAction } from '@/api/manage.js';
import { useRouter } from 'vue-router';

export default {
  name: 'UserRegister',
  props: {
    role: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      name: '',
      username: '',
      password: '',
      confirmPassword: '',
      error: null,
    };
  },
  methods: {
    signUpWithGoogle() {
      const redirectUrl = `${import.meta.env.VITE_API_URL}/auth/google?role=${this.role}`;
      window.location.href = redirectUrl;
    },
    async registerLocally() {
      // 验证密码是否匹配
      if (this.password !== this.confirmPassword) {
        this.error = 'Passwords do not match';
        return;
      }
      
      // 验证必填字段
      if (!this.name || !this.username || !this.password) {
        this.error = 'All fields are required';
        return;
      }
      
      try {
        // 准备注册数据
        const registrationData = {
          role: this.role,
          name: this.name,
          email: `${this.username}@example.com`, // 使用username生成临时email
          password: this.password,
        };
        
        // 发送注册数据到后端API
        const response = await postAction('/register', registrationData);
        
        if (response.data.token) {
          // 保存JWT令牌到localStorage
          localStorage.setItem('user-token', response.data.token);

          // 保存用户信息用于测试登录
          const users = JSON.parse(localStorage.getItem('users')) || [];
          users.push({ email: registrationData.email, password: registrationData.password });
          localStorage.setItem('users', JSON.stringify(users));
          
          // 导航到登录页面
          this.$router.push('/login');
          
          // 显示成功消息
          alert('Registration successful! Please log in.');
        } else {
          this.error = 'Registration failed. Please try again.';
        }
      } catch (err) {
        console.error(err);
        this.error = 'Registration failed. Please try again.';
      }
    },
  },
};
</script>

<style scoped>
.register-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: linear-gradient(90deg, #1E3A8A, #3B82F6);
  color: white;
  padding: 1rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.google-signup-btn {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  font-size: 1.1rem;
  background-color: white;
  color: #333;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 280px;
}

.google-signup-btn:hover {
  background-color: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.google-icon {
  width: 20px;
  height: 20px;
  margin-right: 0.5rem;
}

.divider {
  margin: 1.5rem 0;
  font-weight: bold;
  color: #cbd5e1;
  position: relative;
  width: 280px;
  text-align: center;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 40%;
  height: 1px;
  background-color: #cbd5e1;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.register-form {
  display: flex;
  flex-direction: column;
  width: 280px;
}

.register-form input {
  margin-bottom: 1rem;
  padding: 0.75rem;
  font-size: 1rem;
  border-radius: 5px;
  border: none;
  color: #333;
  background-color: white;
  transition: all 0.3s ease;
}

.register-form input:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.3);
}

.register-form button {
  background: linear-gradient(90deg, #FF0080, #7928CA);
  color: white;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 0.5rem;
}

.register-form button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.register-form button:active {
  transform: translateY(0);
}

.error {
  margin-top: 1rem;
  padding: 0.75rem;
  background-color: rgba(239, 68, 68, 0.2);
  border-radius: 5px;
  color: #f87171;
  font-weight: 500;
  text-align: center;
  width: 280px;
}
</style>