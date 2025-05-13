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
      console.log('Route:', this.$route);
      console.log('Callback query:', this.$route.query);
      const { user, role } = this.$route.query;
      if (!user || !role) {
        console.error('Missing query parameters:', this.$route.query);
        throw new Error('Missing user or role in query parameters');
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
      
      // Set token for OAuth
      localStorage.setItem('token', 'oauth-token');
      
      // Set current user email
      let userEmail = '';
      if (userData.emails && userData.emails.length > 0) {
        userEmail = userData.emails[0].value;
        localStorage.setItem('currentUserEmail', userEmail);
      }
      
      // Create or update user profile in localStorage
      const profiles = JSON.parse(localStorage.getItem('mock-user-profiles')) || {};
      
      if (userEmail && !profiles[userEmail]) {
        // Create a new user profile
        profiles[userEmail] = {
          fullName: userData.displayName || 'Google User',
          birthday: userData._json?.birthday || '1970-01-01',
          email: userEmail,
          // TODO: Add logic to fetch and set the photo URL
          photoUrl: userData.photos?.[0]?.value || ''
        };
        
        localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
        console.log('Created user profile for:', userEmail);
      }
      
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