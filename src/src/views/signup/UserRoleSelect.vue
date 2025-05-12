<template>
  <div class="role-select-container">
    <div class="overlay" :style="{ backgroundImage: `url(${backgroundImage})` }"></div>
    <div class="content-wrapper">
      <!-- SenStride Icon -->
      <h1>Please Select Your Role</h1>
      <img :src="senstrideLogo" alt="SenStride Logo" class="senstride-logo-fixed" />
      <p class="subtitle">Select your role first to start the registration process</p>
      <div class="role-options">
        <div
          class="role-card"
          :class="{ selected: selectedRole === 'user' }"
          @click="selectRole('user')"
        >
          <input
            type="radio"
            v-model="selectedRole"
            value="user"
            id="user"
            hidden
          />
          <label for="user">User</label>
          <img :src="userAvatar" alt="User Avatar" class="avatar" />
        </div>
        <div
          class="role-card"
          :class="{ selected: selectedRole === 'clinician' }"
          @click="selectRole('clinician')"
        >
          <input
            type="radio"
            v-model="selectedRole"
            value="clinician"
            id="clinician"
            hidden
          />
          <label for="clinician">Clinician</label>
          <img :src="clinicianAvatar" alt="Clinician Avatar" class="avatar" />
        </div>
        <div
          class="role-card"
          :class="{ selected: selectedRole === 'admin' }"
          @click="selectRole('admin')"
        >
          <input
            type="radio"
            v-model="selectedRole"
            value="admin"
            id="admin"
            hidden
          />
          <label for="admin">Admin</label>
          <img :src="adminAvatar" alt="Admin Avatar" class="avatar" />
        </div>
      </div>
      <div class="button-group">
        <button
          class="register-btn"
          @click="goToRegister"
          :disabled="!selectedRole"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import backgroundImage from '@/assets/background.jpg';
import userAvatar from '@/assets/user_avatar.png';
import clinicianAvatar from '@/assets/clinician_avatar.png';
import adminAvatar from '@/assets/admin_avatar.png';
import senstrideLogo from '@/assets/senstride Icon.svg';

export default {
  name: 'UserRoleSelect',
  data() {
    return {
      selectedRole: '',
      backgroundImage,
      userAvatar,
      clinicianAvatar,
      adminAvatar,
      senstrideLogo,
    };
  },
  methods: {
    selectRole(role) {
      this.selectedRole = role;
    },
    goToRegister() {
      if (this.selectedRole) {
        this.$router.push({
          name: 'UserRegister',
          params: { role: this.selectedRole },
        });
      }
    },
  },
};
</script>

<style scoped>
.senstride-logo-fixed {
  position: fixed;
  top: 1rem;
  right: 1rem;
  width: 50px;
  height: 50px;
  object-fit: contain;
  z-index: 9999;
}

.role-select-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(135deg, #ffffff, #f0f4f8);
  display: flex;
  justify-content: center;
  align-items: center;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  opacity: 0.4;
  z-index: 1;
}

.content-wrapper {
  position: relative;
  z-index: 2;
  width: 90%;
  max-width: 900px;
  padding: 2rem;
  text-align: center;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0);
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: auto;
  max-height: 90vh;
}

.subtitle {
  font-size: 1.2rem;
  font-weight: bold;
  font-family: 'Open Sans', sans-serif;
  color: #6b7280;
  margin-bottom: 3.0rem;
}

h1 {
  font-size: 3.5rem;
  font-weight: 700;
  font-family: 'Open Sans', sans-serif;
  background: linear-gradient(90deg, #1E3A8A,rgb(94, 135, 200));
  -webkit-background-clip: text;
  color: transparent;
  margin-bottom: 0.2rem;
}

.role-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  flex-grow: 1;
}

.role-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: #ffffff;
  border: 2px solid #e0e4e8;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  height: 100%;
  box-sizing: border-box;
}

.role-card:hover {
  transform: translateY(-0.5rem);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.1);
  border-color: #4a90e2;
}

.role-card.selected {
  border-color: #4a90e2;
  background: #f5faff;
  box-shadow: 0 0 1rem rgba(74, 144, 226, 0.3);
}

.avatar {
  width: 80%;
  aspect-ratio: 1/1;
  margin-top: 1rem; /* Adjusted margin after reordering */
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #e0e4e8;
  transition: border-color 0.3s ease;
}

.role-card.selected .avatar {
  border-color: #4a90e2;
}

.role-card label {
  font-family: 'Open Sans', sans-serif;
  font-size: 1.5rem;
  font-weight: bold; /* Bold the label */
  background: linear-gradient(90deg, #1E3A8A,rgb(94, 135, 200));
  -webkit-background-clip: text;
  color: transparent;
  cursor: pointer;
}

.button-group {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.register-btn {
  padding: 0.5rem 10rem; /* Thinner (0.5rem vertical) and 2x wider (10rem horizontal) */
  font-size: 1.3rem;
  font-weight: 600;
  font-family: 'Open Sans', sans-serif;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s;
  background: linear-gradient(90deg, #1E3A8A,rgb(94, 135, 200));
  color: white;
}

.register-btn:hover:enabled {
  transform: scale(1.05);
}

button:disabled {
  background: #d0d5dd;
  color: #6b7280;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .content-wrapper {
    width: 95%;
    padding: 1.5rem;
    max-height: 95vh;
  }

  .subtitle {
    font-size: 1rem;
    margin-bottom: 1.2rem;
  }

  h1 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .role-options {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .role-card {
    padding: 1rem;
    width: 100%;
    max-width: 300px;
    margin: 0 auto;
  }

  .avatar {
    width: 70%;
    margin-top: 0.75rem;
  }

  .role-card label {
    font-size: 1.25rem;
  }

  .button-group {
    margin-top: 1.5rem;
  }

  .register-btn {
    padding: 0.4rem 6rem; /* Adjusted for mobile: thinner and wider */
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .subtitle {
    font-size: 0.9rem;
    margin-bottom: 0.8rem;
  }

  h1 {
    font-size: 1.75rem;
    margin-bottom: 1rem;
  }

  .role-card {
    padding: 0.75rem;
    max-width: 250px;
  }

  .avatar {
    width: 60%;
    margin-top: 0.5rem;
  }

  .role-card label {
    font-size: 1rem;
  }

  .register-btn {
    padding: 0.3rem 4rem; /* Further adjusted for very small screens */
    font-size: 1rem;
  }
}
</style>