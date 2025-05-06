<style scoped>
.btn-check:checked + .btn {
  border-width: 3px !important;
}


</style>

<template>
  <div class="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <div class="card p-4 shadow" style="max-width: 700px; width: 100%;">
      <h4 class="text-center mb-4">Fall Risk Assessment</h4>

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
              class="btn-check formbtn"
              :id="`q${qIndex}o${oIndex}`"
              :name="`question${qIndex}`"
              :value="option.score"
              v-model="responses[qIndex]"
              autocomplete="off"
            />
            <label
              class="btn rounded-circle d-flex align-items-center justify-content-center"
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
        <button class="btn btn-primary" @click="submit">Submit</button>
      </div>
    </div>
  </div>
</template>
<script scoped>
export default {
    name: 'PreScreenForm',
    data() {
    return {
      questions: [
        {
          text: "Have you fallen in the past 12 months?",
          options: [
            { label: "No fall", score: 0 },
            { label: "1 fall", score: 1 },
            { label: "2+ falls", score: 5 },
          ],
        },
        {
          text: "Do you experience congnitive difficulties? (e.g. forgets limitations, poor judgement)",
          options: [
            { label: "No issue", score: 0 },
            { label: "Sometimes", score: 1 },
            { label: "Frequently", score: 2 },
          ],
        },
        {
          text: "Do you experience continence problems?",
          options: [
            { label: "None", score: 0 },
            { label: "Occasional", score: 1 },
            { label: "Frequent", score: 2 },
          ],
        },
        {
          text: "Are you always caution and aware of the dangers around you?",
          options: [
            { label: "Good awareness", score: 0 },
            { label: "To cautious", score: 1 },
            { label: "Risky", score: 2 },
          ],
        },
        {
          text: "Do you feel unsteady when standing/walking?",
          options: [
            { label: "Steadyt", score: 0 },
            { label: "Minimal unsteadiness", score: 1 },
            { label: "Severe unsteadiness", score: 2 },
          ],
        },

        
        
      ],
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
      alert(`Total Risk Score: ${total}`);
    },
  },
};
</script>