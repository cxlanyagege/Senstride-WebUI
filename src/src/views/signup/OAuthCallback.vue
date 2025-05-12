<template>
  <div class="callback-container">
    <h1>Processing Authentication...</h1>
  </div>
</template>

<script>
export default {
  name: 'OAuthCallback',
  async mounted() {
    console.log('Mounted OAuthCallback');
    try {
      console.log('Callback query:', this.$route.query);
      const { user, role } = this.$route.query;
      if (!user || !role) {
        throw new Error('Missing user or role query parameters');
      }
      let userData;
      try {
        userData = JSON.parse(decodeURIComponent(user));
      } catch (parseError) {
        throw new Error(`Failed to parse user data: ${parseError.message}`);
      }
      console.log('Authenticated user:', userData, 'Role:', role);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('role', role);
      await this.$router.push({ path: '/patient' });
    } catch (error) {
      console.error('Authentication failed:', error.message);
      alert('Authentication failed. Please try again.');
      await this.$router.push({ path: '/userroleselect' });
    }
  },
};
</script>

<style scoped>
.callback-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(90deg, #1E3A8A, #3B82F6);
  color: white;
}

h1 {
  font-size: 1.5rem;
}
</style>