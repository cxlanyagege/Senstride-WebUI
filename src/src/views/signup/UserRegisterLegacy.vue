<template>
  <div class="container">
    <div class="overlay" :style="{ backgroundImage: `url(${backgroundImage})` }"></div>
    <div class="card">
      <h1>Register</h1>
      <p v-if="role" class="role-info">
        Registering as: <span>{{ role }}</span>
      </p>
      <p v-else class="role-info error">
        No role selected. Please go back and select a role.
      </p>
      <div class="form-wrapper">
        <form v-if="role" @submit.prevent="register">
          <!-- User Form -->
          <div v-if="role === 'user'">
            <div class="form-group">
              <label for="name">Name</label>
              <input
                v-model="name"
                type="text"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>
            <div class="form-group">
              <label for="gender">Gender</label>
              <select v-model="gender" id="gender" required>
                <option value="" disabled>Select your gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div class="form-group">
              <label for="dateOfBirth">Date of Birth</label>
              <input
                v-model="dateOfBirth"
                type="date"
                id="dateOfBirth"
                required
              />
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                v-model="email"
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div class="form-group">
              <label for="mobile">Mobile Number</label>
              <input
                v-model="mobile"
                type="tel"
                id="mobile"
                placeholder="Enter your mobile number"
                required
              />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input
                v-model="password"
                type="password"
                id="password"
                placeholder="Enter your password"
                required
              />
            </div>
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input
                v-model="confirmPassword"
                type="password"
                id="confirmPassword"
                placeholder="Confirm your password"
                required
              />
            </div>
            <div class="form-group">
              <label for="height">Height (cm)</label>
              <input
                v-model="height"
                type="number"
                id="height"
                placeholder="Enter your height in cm"
                required
              />
            </div>
            <div class="form-group">
              <label for="weight">Weight (kg)</label>
              <input
                v-model="weight"
                type="number"
                id="weight"
                placeholder="Enter your weight in kg"
                required
              />
            </div>
            <div class="form-group">
              <label for="referredBy">Referred By</label>
              <input
                v-model="referredBy"
                type="text"
                id="referredBy"
                placeholder="Who referred you? (Optional)"
              />
            </div>
          </div>

          <!-- Clinician Form -->
          <div v-if="role === 'clinician'">
            <div class="form-group">
              <label for="clinicName">Name of the Clinic</label>
              <input
                v-model="clinicName"
                type="text"
                id="clinicName"
                placeholder="Enter the clinic name"
                required
              />
            </div>
            <div class="form-group">
              <label for="clinicCertificate">Special Certificate Verifying the Clinic</label>
              <input
                v-model="clinicCertificate"
                type="text"
                id="clinicCertificate"
                placeholder="Enter certificate details"
                required
              />
            </div>
            <div class="form-group">
              <label for="name">Full Name</label>
              <input
                v-model="name"
                type="text"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div class="form-group">
              <label for="gender">Gender</label>
              <select v-model="gender" id="gender" required>
                <option value="" disabled>Select your gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                v-model="email"
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div class="form-group">
              <label for="mobile">Mobile Number</label>
              <input
                v-model="mobile"
                type="tel"
                id="mobile"
                placeholder="Enter your mobile number"
                required
              />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input
                v-model="password"
                type="password"
                id="password"
                placeholder="Enter your password"
                required
              />
            </div>
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input
                v-model="confirmPassword"
                type="password"
                id="confirmPassword"
                placeholder="Confirm your password"
                required
              />
            </div>
          </div>

          <!-- Admin Form -->
          <div v-if="role === 'admin'">
            <div class="form-group">
              <label for="facilityName">Name of the Facility</label>
              <input
                v-model="facilityName"
                type="text"
                id="facilityName"
                placeholder="Enter the facility name"
                required
              />
            </div>
            <div class="form-group">
              <label for="accountManager">Name of the Account Manager</label>
              <input
                v-model="accountManager"
                type="text"
                id="accountManager"
                placeholder="Enter the account manager's name"
                required
              />
            </div>
            <div class="form-group">
              <label for="contact">Contact Number</label>
              <input
                v-model="contact"
                type="tel"
                id="contact"
                placeholder="Enter the contact number"
                required
              />
            </div>
            <div class="form-group">
              <label for="name">Full Name</label>
              <input
                v-model="name"
                type="text"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div class="form-group">
              <label for="gender">Gender</label>
              <select v-model="gender" id="gender" required>
                <option value="" disabled>Select your gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                v-model="email"
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div class="form-group">
              <label for="password">Password</label>
              <input
                v-model="password"
                type="password"
                id="password"
                placeholder="Enter your password"
                required
              />
            </div>
            <div class="form-group">
              <label for="confirmPassword">Confirm Password</label>
              <input
                v-model="confirmPassword"
                type="password"
                id="confirmPassword"
                placeholder="Confirm your password"
                required
              />
            </div>
            <div class="form-group">
              <label for="address">Address</label>
              <textarea
                v-model="address"
                id="address"
                placeholder="Enter the facility address"
                required
                rows="3"
              ></textarea>
            </div>
            <div class="form-group">
              <label for="facilityCertificate">Special Certificate Verifying the Facility</label>
              <input
                v-model="facilityCertificate"
                type="text"
                id="facilityCertificate"
                placeholder="Enter certificate details"
                required
              />
            </div>
          </div>

          <button type="submit">Register</button>
        </form>
      </div>
      <p class="back-link">
        Already have an account?
        <router-link to="/login">Back to Log In Page</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import backgroundImage from '@/assets/background.jpg';
import { useRouter } from 'vue-router';
import { postAction } from '@/api/manage.js';

const router = useRouter();
const route = useRoute();
const role = ref(route.params.role || '');

// Debug the role parameter on mount
onMounted(() => {
  console.log('Route Params:', route.params);
  console.log('Selected Role:', role.value);
});

// Common Fields
const name = ref('');
const gender = ref('');
const email = ref('');
const mobile = ref('');
const password = ref('');
const confirmPassword = ref('');

// User-Specific Fields
const dateOfBirth = ref('');
const height = ref('');
const weight = ref('');
const referredBy = ref('');

// Clinician-Specific Fields
const clinicName = ref('');
const clinicCertificate = ref('');

// Admin-Specific Fields
const facilityName = ref('');
const accountManager = ref('');
const contact = ref('');
const address = ref('');
const facilityCertificate = ref('');

const register = async () => {
  // Validate Password Match
  if (password.value !== confirmPassword.value) {
    alert('Passwords do not match');
    return;
  }

  // Validate Required Fields Based on Role, including Gender
  if (
    name.value &&
    gender.value &&
    email.value &&
    password.value &&
    confirmPassword.value &&
    (role.value !== 'user' || (dateOfBirth.value && height.value && weight.value && mobile.value)) &&
    (role.value !== 'clinician' || (clinicName.value && clinicCertificate.value && mobile.value)) &&
    (role.value !== 'admin' || (facilityName.value && accountManager.value && contact.value && address.value && facilityCertificate.value))
  ) {
    // Prepare Registration Data
    const registrationData = {
      role: role.value,
      name: name.value,
      gender: gender.value,
      email: email.value,
      password: password.value,
    };

    // Add Role-Specific Data
    if (role.value === 'user') {
      Object.assign(registrationData, {
        dateOfBirth: dateOfBirth.value,
        mobile: mobile.value,
        height: height.value,
        weight: weight.value,
        referredBy: referredBy.value,
      });
    } else if (role.value === 'clinician') {
      Object.assign(registrationData, {
        clinicName: clinicName.value,
        clinicCertificate: clinicCertificate.value,
        mobile: mobile.value,
      });
    } else if (role.value === 'admin') {
      Object.assign(registrationData, {
        facilityName: facilityName.value,
        accountManager: accountManager.value,
        contact: contact.value,
        address: address.value,
        facilityCertificate: facilityCertificate.value,
      });
    }

try {
      // Send registration data to backend API
      const response = await postAction('/register', registrationData);
      
      if (response.data.token) {
        // Save the JWT token to localStorage
        localStorage.setItem('user-token', response.data.token);

        // Save user info for testing login
        const users = JSON.parse(localStorage.getItem('users')) || [];
        users.push({ email: registrationData.email, password: registrationData.password });
        localStorage.setItem('users', JSON.stringify(users));
        
        // Optionally, navigate to the login or dashboard page after successful registration
        router.push('/login');
        
        // Optionally, display success message
        alert('Registration successful! Please log in.');

      } else {
        alert('Registration failed: No token returned.');
      }
    } catch (error) {
      // Handle registration errors (e.g., duplicate email)
      console.error(error);
      alert('Registration failed. Please try again.');
    }
  } else {
    alert('Please fill in all required fields.');
  }
};
</script>

<style scoped lang="scss">
.container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f3f4f6; /* Fallback background color */
  overflow: hidden; /* Prevent container from scrolling */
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
  background-attachment: fixed; /* Fix the background image */
  opacity: 0.4; /* Match UserRoleSelect.vue opacity */
  z-index: 1;
}

.card {
  position: relative;
  z-index: 2;
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
  box-sizing: border-box;
  max-height: 80vh; /* Limit card height to 80% of viewport height */
  overflow-y: auto; /* Allow card to scroll if content overflows */
}

.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0; /* Ensure no extra spacing between form elements */
}

form {
  margin: 0;
  padding: 0;
}

.role-info {
  color: #4b5563;
  margin-bottom: 1rem;

  span {
    font-weight: 600;
    font-family: 'Open Sans', sans-serif;
    color: #e3342f;
  }

  &.error {
    color: #e3342f;
  }
}

.form-group {
  margin-bottom: 1rem;
  text-align: left;
  width: 100%;
  box-sizing: border-box;

  label {
    display: block;
    font-size: 0.875rem;
    font-weight: 500;
    font-family: 'Open Sans', sans-serif;
    color: #374151;
    margin-bottom: 0.25rem;
    width: 100%;
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    font-size: 1rem;
    font-family: 'Open Sans', sans-serif;
    outline: none;
    box-sizing: border-box;

    &:focus {
      border-color: #2563eb;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);
    }
  }

  textarea {
    resize: vertical;
  }

  select {
    appearance: none;
    background-image: url("data:image/svg+xml;utf8,<svg fill='black' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>");
    background-repeat: no-repeat;
    background-position: right 0.5rem center;
  }
}

button {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Open Sans', sans-serif;
  background: linear-gradient(90deg, #FF0080, #7928CA); /* Use background for gradient */
  color: #fff;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: transform 0.2s; /* Transition for transform */

  &:hover {
    transform: scale(1.05); /* Scale on hover, matching UserRoleSelect.vue */
  }
}

.back-link {
  margin-top: 1rem;
  font-size: 0.875rem;
  font-family: 'Open Sans', sans-serif;
  color: #4b5563;

  a {
    color: #2563eb;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

/* Responsive adjustments for mobile */
@media (max-width: 768px) {
  .card {
    padding: 1.5rem;
    max-width: 90%;
    max-height: 85vh; /* Slightly more height on mobile to fit content */
  }

  .form-group {
    margin-bottom: 0.75rem;
  }

  label {
    font-size: 0.85rem;
    font-family: 'Open Sans', sans-serif;
  }

  input,
  select,
  textarea {
    font-size: 0.95rem;
    font-family: 'Open Sans', sans-serif;
    padding: 0.4rem 0.6rem;
  }

  button {
    padding: 0.6rem;
    font-size: 0.95rem;
    font-family: 'Open Sans', sans-serif;
  }
}
</style>