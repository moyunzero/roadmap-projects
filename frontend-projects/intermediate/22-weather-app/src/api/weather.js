const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

/** WMO weather_code → 中文概况 */
const WMO_ZH = {
  0: '晴',
  1: '大致晴朗',
  2: '局部多云',
  3: '多云',
  45: '雾',
  48: '雾凇',
  51: '毛毛雨',
  53: '毛毛雨',
  55: '毛毛雨',
  61: '小雨',
  63: '中雨',
  65: '大雨',
  71: '小雪',
  73: '中雪',
  75: '大雪',
  80: '阵雨',
  81: '阵雨',
  82: '强阵雨',
  95: '雷暴',
  96: '雷暴伴冰雹',
  99: '雷暴伴冰雹',
}

export function weatherCodeLabel(code) {
  if (code == null) return '—'
  return WMO_ZH[code] || `天气码 ${code}`
}

/** 城市名 → 第一条地理结果 */
async function geocode(name) {
  const params = new URLSearchParams({
    name: name.trim(),
    count: '1',
    language: 'zh',
  })
  const res = await fetch(`${GEO_URL}?${params}`)
  if (!res.ok) throw new Error(`地理编码失败（${res.status}）`)
  const data = await res.json()
  if (!data.results?.length) {
    throw new Error('找不到该地点，请换一个城市试试（如：北京、上海、London）')
  }
  return data.results[0]
}

/**
 * Open-Meteo：地理编码 + 预报
 * past_days=1 + forecast_days=2 → 足够切 past/future 各约 24h
 */
export async function fetchWeather(location) {
  const trimmed = location.trim()
  if (!trimmed) throw new Error('请输入地点')

  const place = await geocode(trimmed)

  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    timezone: 'auto',
    past_days: '1',
    forecast_days: '2',
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation_probability',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'wind_speed_10m',
    ].join(','),
    daily: ['temperature_2m_max', 'temperature_2m_min', 'weather_code'].join(','),
    wind_speed_unit: 'kmh',
  })

  const res = await fetch(`${FORECAST_URL}?${params}`)
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(body || `天气请求失败（${res.status}）`)
  }
  const raw = await res.json()

  const cur = raw.current || {}
  const daily = raw.daily || {}
  const hourly = raw.hourly || {}

  // 把并行数组收成小时对象列表
  const hours = (hourly.time || []).map((time, i) => ({
    time,
    temp: hourly.temperature_2m?.[i],
    precipprob: hourly.precipitation_probability?.[i],
    weathercode: hourly.weather_code?.[i],
    conditions: weatherCodeLabel(hourly.weather_code?.[i]),
    windspeed: hourly.wind_speed_10m?.[i],
    datetimeEpoch: Math.floor(new Date(time).getTime() / 1000),
  }))

  return {
    provider: 'open-meteo',
    resolvedAddress: [place.name, place.admin1, place.country]
      .filter(Boolean)
      .join(', '),
    latitude: place.latitude,
    longitude: place.longitude,
    timezone: raw.timezone,
    currentConditions: {
      temp: cur.temperature_2m,
      feelslike: cur.apparent_temperature,
      humidity: cur.relative_humidity_2m,
      precipprob: cur.precipitation_probability,
      windspeed: cur.wind_speed_10m,
      winddir: cur.wind_direction_10m,
      weathercode: cur.weather_code,
      conditions: weatherCodeLabel(cur.weather_code),
      datetime: cur.time,
      datetimeEpoch: cur.time
        ? Math.floor(new Date(cur.time).getTime() / 1000)
        : Math.floor(Date.now() / 1000),
    },
    today: {
      tempmax: daily.temperature_2m_max?.[1] ?? daily.temperature_2m_max?.[0],
      tempmin: daily.temperature_2m_min?.[1] ?? daily.temperature_2m_min?.[0],
    },
    hours,
    raw, 
  }
}

export function slicePastFuture24(hours = [], nowEpoch) {
  if (!hours.length) return { past: [], future: [], all: [] }

  const epoch =
    typeof nowEpoch === 'number' ? nowEpoch : Math.floor(Date.now() / 1000)

  let idx = hours.findIndex((h) => h.datetimeEpoch >= epoch)
  if (idx === -1) idx = hours.length

  const past = hours.slice(Math.max(0, idx - 24), idx)
  const future = hours.slice(idx, idx + 24)
  return { past, future, all: [...past, ...future] }
}