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
      <input v-model="firstName" type="text" placeholder="First Name" required />
      <input v-model="lastName" type="text" placeholder="Last Name" required />
      <input v-model="username" type="text" placeholder="Username" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">Register</button>
    </form>

    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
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
      firstName: '',
      lastName: '',
      username: '',
      password: '',
      error: null,
    };
  },
  methods: {
    signUpWithGoogle() {
      const redirectUrl = `${import.meta.env.VITE_API_URL}/auth/google?role=${this.role}`;
      window.location.href = redirectUrl;
    },
    async registerLocally() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            firstName: this.firstName,
            lastName: this.lastName,
            username: this.username,
            password: this.password,
          }),
        });

        if (!response.ok) {
          const { message } = await response.json();
          throw new Error(message || 'Registration failed');
        }

        const user = await response.json();
        this.$router.push({path: '/patient', query: { role: this.role, user: JSON.stringify(user) }});
      } catch (err) {
        this.error = err.message;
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
  transition: background-color 0.3s;
}

.google-signup-btn:hover {
  background-color: #f0f0f0;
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
}

.register-form {
  display: flex;
  flex-direction: column;
  width: 250px;
}

.register-form input {
  margin-bottom: 1rem;
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 4px;
  border: none;
  color: black;
  background-color: white;
}

.register-form button {
  background-color: white;
  color: #333;
  padding: 0.75rem;
  font-size: 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.register-form button:hover {
  background-color:rgb(24, 4, 4);
}

.error {
  margin-top: 1rem;
  color: #f87171;
  font-weight: bold;
}
</style>