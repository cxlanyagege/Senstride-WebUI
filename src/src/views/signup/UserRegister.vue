<template>
  <div class="register-container">
    <h1>Register as {{ role }}</h1>
    <button @click="signUpWithGoogle" class="google-signup-btn">
      <img src="@/assets/google_icon.png" alt="Google Icon" class="google-icon" />
      Sign up with Google
    </button>
    <div class="legacy-link">
      <router-link :to="{name: 'UserRegisterLegacy', params: {role}}">Use legacy sign up</router-link>
    </div>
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
  methods: {
    async signUpWithGoogle() {
      try {
        console.log('VITE_API_URL:', import.meta.env.VITE_API_URL);
        const redirectUrl = `${import.meta.env.VITE_API_URL}/auth/google?role=${this.role}`;
        console.log('Redirecting to:', redirectUrl);
        window.location.href = redirectUrl;
      } catch (error) {
        console.error('Google sign-up failed:', error);
        alert('Google sign-up failed. Please try again.');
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

.legacy-link {
  margin-top: 2rem;
  text-align: center;
}

.legacy-link a {
  color: white;
  text-decoration: underline;
  font-size: 0.9rem;
  opacity: 0.8;
  transition: opacity 0.3s;
}

.legacy-link a:hover {
  opacity: 1;
}
</style>