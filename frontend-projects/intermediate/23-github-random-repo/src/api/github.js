const LANG_URL =
  'https://cdn.jsdelivr.net/gh/nilbuild/githunt@master/src/data/language-colors.json'

/** 常用语言*/
const POPULAR = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'Go',
  'Rust',
  'C',
  'C++',
  'C#',
  'PHP',
  'Ruby',
  'Swift',
  'Kotlin',
  'Dart',
  'Shell',
  'HTML',
  'CSS',
  'Vue',
  'Jupyter Notebook',
]

export async function fetchLanguages() {
  const res = await fetch(LANG_URL)
  if (!res.ok) throw new Error(`语言列表失败（${res.status}）`)
  const colors = await res.json()
  const all = Object.keys(colors)
  const popular = POPULAR.filter((name) => all.includes(name))
  // 若 CDN 临时挂了筛空，退回全表前 40 个
  return popular.length ? popular : all.slice(0, 40).sort()
}

/**
 * 按语言搜仓库（GitHub Search API）
 * @param {string} language
 */
export async function searchRepos(language) {
  const q = `language:${language}`
  const params = new URLSearchParams({
    q,
    sort: 'stars',
    order: 'desc',
    per_page: '30',
  })

  const res = await fetch(
    `https://api.github.com/search/repositories?${params}`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        // 未登录也能用；限流更严（约 60 次/小时）
      },
    },
  )

  if (res.status === 403) {
    throw new Error('GitHub API 限流了，请稍后再试（或加 Token）')
  }
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(body || `搜索失败（${res.status}）`)
  }

  return res.json() // { total_count, items: [...] }
}

/** 从 items 里随机取一个；空数组返回 null */
export function pickRandom(items = []) {
  if (!items.length) return null
  const i = Math.floor(Math.random() * items.length)
  return items[i]
}