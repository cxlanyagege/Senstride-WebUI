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
      <h4 class="text-center mb-4" style="margin-top: 1rem;">Risk Assessment Form</h4>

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
      <div class="mt-4 d-flex justify-content-between align-items-center">
        <div class="text-danger" v-if="getUnansweredCount() > 0">
          <small>* Please answer {{ getUnansweredCount() }} question(s) before proceeding</small>
        </div>
        <div class="text-end">
          <button class="btn btn-primary" @click="submit">Submit</button>
        </div>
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
    getUnansweredCount() {
      return this.questions.length - this.responses.filter(r => r !== undefined).length;
    },    submit() {
      // Check if all questions have been answered
      const unansweredQuestions = this.questions.length - this.responses.filter(r => r !== undefined).length;
      
      // Alert if there are unanswered questions
      if (unansweredQuestions > 0) {
        alert(`Please answer ${unansweredQuestions} question(s) before proceeding`);
        return;
      }
      
      // Calculate the total score
      const total = this.responses.reduce((sum, score) => sum + Number(score || 0), 0);

      // 不再将总分保存到全局的localStorage中，而是只保存到用户自己的配置中
      // 获取当前用户的email
      const currentEmail = localStorage.getItem('currentUserEmail');
      if (currentEmail) {
        const profiles = JSON.parse(localStorage.getItem('mock-user-profiles') || '{}');
        if (profiles[currentEmail]) {
          // 创建风险评估答案对象
          const riskAnswers = {};
          this.responses.forEach((score, index) => {
            const question = this.questions[index];
            const optionIndex = question.options.findIndex(opt => opt.score === Number(score));
            if (optionIndex >= 0) {
              riskAnswers[index] = {
                questionIndex: index,
                optionIndex: optionIndex,
                optionLabel: question.options[optionIndex].label,
                score: Number(score)
              };
            }
          });
          
          // 更新用户配置文件
          profiles[currentEmail].riskAnswers = riskAnswers;
          localStorage.setItem('mock-user-profiles', JSON.stringify(profiles));
        }
      }

      // Redirect to the patient dashboard
      this.$router.push('/patient');
    },
  },
};
</script>