<script setup>
import { ref, computed } from 'vue'
import questions from './questions'

const currentIndex = ref(0)
const currentQuestion = computed(() => questions[currentIndex.value])
const phase = ref('intro')
const score = ref(0)
const selectedIndex = ref(null)
const locked = ref(false)
const answers = ref([])

const isLastQuestion = computed(
  () => currentIndex.value === questions.length - 1,
)

const startQuiz = () => {
  phase.value = 'question'
}

const selectOption = (index) => {
  if (locked.value) return

  selectedIndex.value = index
  locked.value = true

  const isCorrect = index === currentQuestion.value.correctIndex
  if (isCorrect) {
    score.value += 1
  }

  answers.value.push({
    questionId: currentQuestion.value.id,
    question: currentQuestion.value.question,
    options: currentQuestion.value.options,
    selectedIndex: index,
    correctIndex: currentQuestion.value.correctIndex,
    isCorrect,
  })
}

const optionClass = (index) => {
  if (!locked.value) return ''
  if (index === currentQuestion.value.correctIndex) return 'is-correct'
  if (index === selectedIndex.value) return 'is-wrong'
  return ''
}

const goNext = () => {
  if (currentIndex.value + 1 < questions.length) {
    currentIndex.value += 1
    selectedIndex.value = null
    locked.value = false
  } else {
    phase.value = 'results'
  }
}

const restart = () => {
  phase.value = 'intro'
  currentIndex.value = 0
  score.value = 0
  selectedIndex.value = null
  locked.value = false
  answers.value = []
}
</script>

<template>
  <div class="container">
    <div v-if="phase === 'intro'">
      <h1>Welcome to the Quiz App</h1>
      <p>
        共 {{ questions.length }} 道选择题。每题选一个答案，选完后会立刻显示对错；
        全部完成后查看总分和逐题回顾。
      </p>
      <button type="button" @click="startQuiz">Start</button>
    </div>

    <div v-else-if="phase === 'question'" class="card">
      <h1>Quiz App</h1>
      <p>
        第 {{ currentIndex + 1 }} / {{ questions.length }} 题 · 得分：{{ score }}
      </p>
      <p class="question-text">{{ currentQuestion.question }}</p>

      <div
        v-for="(option, index) in currentQuestion.options"
        :key="index"
        class="option-row"
      >
        <button
          type="button"
          class="option-btn"
          :class="optionClass(index)"
          :disabled="locked"
          @click="selectOption(index)"
        >
          {{ option }}
        </button>
      </div>

      <button
        v-if="locked"
        type="button"
        class="next-btn"
        @click="goNext"
      >
        {{ isLastQuestion ? '查看结果' : '下一题' }}
      </button>
    </div>

    <div v-else-if="phase === 'results'" class="card">
      <h1>测验结束</h1>
      <p class="final-score">
        最终得分：<strong>{{ score }}</strong> / {{ questions.length }}
      </p>

      <h2>逐题回顾</h2>
      <ul class="results-list">
        <li v-for="(item, i) in answers" :key="item.questionId ?? i">
          <p>
            <strong>第 {{ i + 1 }} 题：</strong>{{ item.question }}
          </p>
          <p>
            你的答案：{{ item.options[item.selectedIndex] }}
            <span :class="item.isCorrect ? 'tag-ok' : 'tag-bad'">
              {{ item.isCorrect ? '正确' : '错误' }}
            </span>
          </p>
          <p v-if="!item.isCorrect">
            正确答案：{{ item.options[item.correctIndex] }}
          </p>
        </li>
      </ul>

      <button type="button" @click="restart">再玩一次</button>
    </div>
  </div>
</template>
