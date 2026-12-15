<script setup>
import { computed, ref } from 'vue'
import { fetchWeather, slicePastFuture24 } from './api/weather'

const query = ref('')
const lastQuery = ref('')
const weather = ref(null)
const loading = ref(false)
const error = ref('')
const updatedAt = ref(null)

const current = computed(() => weather.value?.currentConditions || null)

const hourBands = computed(() => {
  if (!weather.value?.hours) return { past: [], future: [], all: [] }
  return slicePastFuture24(
    weather.value.hours,
    weather.value.currentConditions?.datetimeEpoch,
  )
})

function formatHourLabel(hour) {
  if (!hour?.time) return ''
  return hour.time.slice(11, 16)
}

const addressParts = computed(() => {
  const parts = (weather.value?.resolvedAddress || '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean)
  return {
    city: parts[0] || '—',
    region: parts.slice(1).join(' · '),
  }
})

function roundTemp(v) {
  if (v == null || Number.isNaN(Number(v))) return '—'
  return `${Math.round(Number(v))}°`
}

function formatClock(date) {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function windDirLabel(deg) {
  if (deg == null || Number.isNaN(Number(deg))) return ''
  const dirs = ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
  return dirs[Math.round(Number(deg) / 45) % 8]
}

async function onSearch() {
  const target = query.value.trim()
  if (!target) {
    error.value = '请输入城市'
    return
  }
  loading.value = true
  error.value = ''
  try {
    weather.value = await fetchWeather(target)
    lastQuery.value = target
    updatedAt.value = new Date()
  } catch (err) {
    weather.value = null
    error.value = err?.message || '加载失败'
    console.error(err)
  } finally {
    loading.value = false
  }
}

async function onRefresh() {
  if (!lastQuery.value) {
    error.value = '请先搜索一个地点'
    return
  }
  query.value = lastQuery.value
  await onSearch()
}
</script>

<template>
  <div class="app">
    <header class="app-header">
      <p class="app-title">SkyCast</p>

      <form class="search-container" @submit.prevent="onSearch">
        <img class="icon" src="./assets/search.png" alt="" width="18" height="18" />
        <label class="sr-only" for="city-search">搜索城市</label>
        <input
          id="city-search"
          v-model="query"
          type="search"
          name="city"
          placeholder="输入城市 / 邮编…"
          autocomplete="off"
          :disabled="loading"
        />
        <button type="submit" :disabled="loading">
          {{ loading ? '搜索中…' : '搜索' }}
        </button>
      </form>

      <button
        type="button"
        class="refresh-btn"
        :disabled="loading || !lastQuery"
        @click="onRefresh"
      >
        <img class="icon" src="./assets/refresh-ccw.png" alt="" width="16" height="16" />
        刷新
      </button>
    </header>

    <p v-if="error" class="status status-error" role="alert">{{ error }}</p>
    <p v-else-if="loading" class="status" aria-live="polite">正在加载天气…</p>
    <p v-else-if="!weather" class="status">输入城市后搜索，查看天气与 48 小时走势。</p>

    <main v-if="weather && current" class="weather-main">
      <section class="weather-card" aria-labelledby="current-heading">
        <h2 id="current-heading" class="sr-only">当前天气</h2>

        <div class="location">
          <img class="icon" src="./assets/map-pin.png" alt="" width="18" height="18" />
          <div class="city-name">
            <p class="name-city">{{ addressParts.city }}</p>
            <p v-if="addressParts.region" class="name-country">{{ addressParts.region }}</p>
          </div>
          <p class="update-time-text">
            更新于 {{ updatedAt ? formatClock(updatedAt) : '—' }}
          </p>
        </div>

        <p class="current-temperature-text">{{ roundTemp(current.temp) }}</p>
        <p class="weather-description-text">{{ current.conditions }}</p>
        <p class="min-max-temperature-text">
          最高 {{ roundTemp(weather.today?.tempmax) }}
          ·
          最低 {{ roundTemp(weather.today?.tempmin) }}
        </p>
      </section>

      <section class="details-card" aria-labelledby="details-heading">
        <h2 id="details-heading" class="sr-only">详细指标</h2>
        <div class="detail-item">
          <p class="detail-label">体感温度</p>
          <p class="detail-value">{{ roundTemp(current.feelslike) }}</p>
        </div>
        <div class="detail-item">
          <p class="detail-label">风速</p>
          <p class="detail-value">
            {{ current.windspeed != null ? Math.round(current.windspeed) + ' km/h' : '—' }}
            <span v-if="windDirLabel(current.winddir)" class="detail-extra">
              {{ windDirLabel(current.winddir) }}
            </span>
          </p>
        </div>
        <div class="detail-item">
          <p class="detail-label">降雨概率</p>
          <p class="detail-value">
            {{ current.precipprob != null ? Math.round(current.precipprob) + '%' : '—' }}
          </p>
        </div>
        <div class="detail-item">
          <p class="detail-label">湿度</p>
          <p class="detail-value">
            {{ current.humidity != null ? Math.round(current.humidity) + '%' : '—' }}
          </p>
        </div>
      </section>

      <section class="hours-card" aria-labelledby="hours-heading">
        <div class="hours-header">
          <h2 id="hours-heading">48 小时天气走势</h2>
          <div class="hours-legend">
            <span class="legend legend-past">过去 24h</span>
            <span class="legend legend-future">未来 24h</span>
          </div>
        </div>

        <div class="hours-scroll" tabindex="0">
          <div
            v-for="(hour, i) in hourBands.past"
            :key="'p-' + hour.datetimeEpoch + '-' + i"
            class="hour-cell is-past"
          >
            <p class="hour-time">{{ formatHourLabel(hour) }}</p>
            <p class="hour-temp">{{ roundTemp(hour.temp) }}</p>
            <p class="hour-precip">
              {{ hour.precipprob != null ? Math.round(hour.precipprob) + '%' : '—' }}
            </p>
            <p class="hour-cond">{{ hour.conditions }}</p>
          </div>

          <div
            v-for="(hour, i) in hourBands.future"
            :key="'f-' + hour.datetimeEpoch + '-' + i"
            class="hour-cell is-future"
            :class="{ 'is-now': i === 0 }"
          >
            <p class="hour-time">{{ i === 0 ? '现在' : formatHourLabel(hour) }}</p>
            <p class="hour-temp">{{ roundTemp(hour.temp) }}</p>
            <p class="hour-precip">
              {{ hour.precipprob != null ? Math.round(hour.precipprob) + '%' : '—' }}
            </p>
            <p class="hour-cond">{{ hour.conditions }}</p>
          </div>
        </div>
      </section>
    </main>

    <p class="attribution">天气数据来自 Open-Meteo（CC BY 4.0）</p>
  </div>
</template>
