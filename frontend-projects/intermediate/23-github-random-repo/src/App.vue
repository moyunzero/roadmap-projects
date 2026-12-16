<script setup>
import { onMounted, ref } from 'vue'
import { fetchLanguages, searchRepos, pickRandom } from './api/github'

const languages = ref([])
const selected = ref('')
const repo = ref(null)
const loading = ref(false)
const error = ref('')
const empty = ref(false)

onMounted(async () => {
  try {
    languages.value = await fetchLanguages()
  } catch (err) {
    error.value = err?.message || '加载语言失败'
    console.error(err)
  }
})

async function loadRandomRepo() {
  if (!selected.value) {
    error.value = '请先选择语言'
    return
  }

  loading.value = true
  error.value = ''
  empty.value = false

  try {
    const data = await searchRepos(selected.value)
    const picked = pickRandom(data.items || [])
    if (!picked) {
      repo.value = null
      empty.value = true
      return
    }
    repo.value = picked
  } catch (err) {
    repo.value = null
    error.value = err?.message || '搜索失败'
    console.error(err)
  } finally {
    loading.value = false
  }
}

function onSearch() {
  loadRandomRepo()
}

function onRefresh() {
  loadRandomRepo()
}
</script>

<template>
  <div class="app">
    <h1>Github Random Repo</h1>

    <div class="container">
      <div class="language-choice">
        <label class="sr-only" for="lang">Programming language</label>
        <select id="lang" v-model="selected" :disabled="loading">
          <option disabled value="">Select a language</option>
          <option v-for="lang in languages" :key="lang" :value="lang">
            {{ lang }}
          </option>
        </select>
        <button type="button" :disabled="loading || !selected" @click="onSearch">
          {{ loading ? 'Loading…' : 'Search' }}
        </button>
      </div>

      <p v-if="error" class="status status-error" role="alert">{{ error }}</p>
      <p v-else-if="loading" class="status" aria-live="polite">Fetching a repository…</p>
      <p v-else-if="empty" class="status">No repositories found for this language.</p>
      <p v-else-if="!repo" class="status">Pick a language and hit Search.</p>

      <div v-if="repo" class="repo-info">
        <div class="repo-item">
          <a
            class="repo-name"
            :href="repo.html_url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ repo.full_name }}
          </a>
          <p class="repo-description">
            {{ repo.description || 'No description' }}
          </p>
          <div class="repo-details">
            <span class="repo-language">{{ repo.language || selected }}</span>
            <span class="repo-stars">★ {{ repo.stargazers_count }}</span>
            <span class="repo-forks">Forks {{ repo.forks_count }}</span>
            <span class="repo-issues">Issues {{ repo.open_issues_count }}</span>
          </div>
          <button type="button" class="refresh-btn" :disabled="loading" @click="onRefresh">
            Refresh
          </button>
        </div>
      </div>
    </div>
  </div>
</template>