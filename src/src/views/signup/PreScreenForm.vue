<style scoped>
.btn-check + .btn {
  border: 3px solid #2d6596 !important;
  background-color: white;
}

.btn-check:checked + .btn {
  border: 2px solid #2d6596 !important; 
  background-color: #2d6596 !important;
}

.circle:hover{
  border: 3px solid #2d6596 !important;
  background-color: rgb(176, 174, 204)
  
}

.btn-primary{
  background: #2d6596 !important;
  border: none;

}

.btn-primary:hover{
  background-color: #042f56 !important;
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
  z-index: 0;
}


</style>

<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 position-relative">
    <div class="overlay" :style="{ backgroundImage: `url(${backgroundImage})` }"></div>
    <div class="card p-4 shadow" style="max-width: 700px; width: 100%; margin: 2rem 0px">
      <h4 class="text-center mb-4" style="margin-top: 1rem;">Fall Risk Assessment</h4>

      <div
        v-for="(question, qIndex) in questions"
        :key="qIndex"
        class="mb-4"
      >
        <label class="form-label fw-bold">
          {{ qIndex + 1 }}. {{ question.text }}
        </label>
        <div class="d-flex justify-content-between flex-wrap">
          <div
            v-for="(option, oIndex) in question.options"
            :key="oIndex"
            class="d-flex flex-column align-items-center justify-content-end mx-2"
            style="width: 80px; height: 120px;"
          >
            <input
              type="radio"
              class="btn-check"
              :id="`q${qIndex}o${oIndex}`"
              :name="`question${qIndex}`"
              :value="option.score"
              v-model="responses[qIndex]"
              autocomplete="off"
            />
            <label
              class="btn rounded-circle d-flex align-items-center justify-content-center circle"
              :for="`q${qIndex}o${oIndex}`"
              :class="getCircleClass(qIndex, option.score)"
              style="width: 40px; height: 40px;"
            ></label>
            <div class="small text-center mt-2" style="max-width: 80px;">
              {{ option.label }}
            </div>
          </div>
        </div>
      </div>

      <div class="text-end mt-3">
        <button class="btn btn-primary" @click="submit">Next</button>
      </div>
    </div>
  </div>
</template>
<script scoped>
import backgroundImage from '@/assets/background.jpg';
import questions from '@/data/formquestions.json';
export default {
    name: 'PreScreenForm',
    data() {
    return {
      backgroundImage: backgroundImage,
      questions,
      responses: [],
    };
  },
  methods: {
    getCircleClass(qIndex, score) {
      const selected = this.responses[qIndex] === score;
      return selected ? 'border-primary bg-primary' : 'border-secondary';
    },
    submit() {
      const total = this.responses.reduce((sum, score) => sum + Number(score || 0), 0);
      // Save the total score to localStorage
      localStorage.setItem('fallRiskScore', total);
      // Redirect to the patient dashboard
      this.$router.push('/patient');
    },
  },
};
</script>