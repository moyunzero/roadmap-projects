const board = document.getElementById('board')
const addCol = document.querySelector('.add-col')
const btnAdd = document.getElementById('btn-add')
const dialog = document.getElementById('add-dialog')
const form = document.getElementById('add-form')
const input = document.getElementById('subreddit-input')
const addError = document.getElementById('add-error')
const btnSubmit = document.getElementById('btn-submit')

btnAdd.addEventListener('click', () => {
    addError.hidden = true
    addError.textContent = ''
    dialog.showModal()
    input.focus()
})

const POSTS_URL = 'https://arctic-shift.photon-reddit.com/api/posts/search'
const SUBREDDITS_URL = 'https://arctic-shift.photon-reddit.com/api/subreddits/search'

let lanes = [
    { name: 'learnprogramming', status: 'loading', posts: [], error: '' },
    { name: 'javascript', status: 'loading', posts: [], error: '' },
]
let openMenu = ''

function normalizeSubreddit(raw) {
    return raw.trim().replace(/^\/?r\//i, '').toLowerCase()
}

function showAddError(message) {
    addError.hidden = false
    addError.textContent = message
}

async function fetchPosts(subreddit) {
    const params = new URLSearchParams({
        subreddit,
        limit: '10',
        sort: 'desc',
    })

    const res = await fetch(`${POSTS_URL}?${params}`)
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
    }

    const json = await res.json()
    return json.data
}

async function subredditExists(name) {
    const params = new URLSearchParams({ subreddit: name })
    const res = await fetch(`${SUBREDDITS_URL}?${params}`)
    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
    }

    const json = await res.json()
    return Array.isArray(json.data) && json.data.length > 0
}

function postUrl(permalink) {
    return `https://www.reddit.com${permalink}`
}

function renderLanes() {
    board.querySelectorAll('.lane').forEach((el) => el.remove())

    lanes.forEach((lane) => {
        const section = document.createElement('section')
        section.className = 'lane'
        section.dataset.name = lane.name

        const header = document.createElement('header')
        header.className = 'lane-header'

        const title = document.createElement('h2')
        title.textContent = `/r/${lane.name}`

        const menuBtn = document.createElement('button')
        menuBtn.type = 'button'
        menuBtn.className = 'btn-menu'
        menuBtn.setAttribute('aria-label', 'Lane menu')
        menuBtn.setAttribute('aria-expanded', openMenu === lane.name ? 'true' : 'false')
        menuBtn.textContent = '⋮'

        header.append(title, menuBtn)

        const list = document.createElement('ul')
        list.className = 'post-list'

        if (lane.status === 'loading') {
            const li = document.createElement('li')
            li.className = 'lane-status'
            li.textContent = 'Loading…'
            list.append(li)
        } else if (lane.status === 'error') {
            const li = document.createElement('li')
            li.className = 'lane-status'
            li.textContent = lane.error
            list.append(li)
        } else if (lane.posts.length === 0) {
            const li = document.createElement('li')
            li.className = 'lane-status'
            li.textContent = 'No posts found.'
            list.append(li)
        } else {
            lane.posts.forEach((post) => {
                const li = document.createElement('li')
                li.className = 'post'

                const score = document.createElement('span')
                score.className = 'post-score'
                score.textContent = String(post.score)

                const link = document.createElement('a')
                link.className = 'post-title'
                link.href = postUrl(post.permalink)
                link.target = '_blank'
                link.rel = 'noopener noreferrer'
                link.textContent = post.title

                const author = document.createElement('span')
                author.className = 'post-author'
                author.textContent = `u/${post.author}`

                li.append(score, link, author)
                list.append(li)
            })
        }

        section.append(header, list)

        if (openMenu === lane.name) {
            const menu = document.createElement('div')
            menu.className = 'lane-menu'

            const refreshBtn = document.createElement('button')
            refreshBtn.type = 'button'
            refreshBtn.dataset.action = 'refresh'
            refreshBtn.textContent = 'Refresh'

            const deleteBtn = document.createElement('button')
            deleteBtn.type = 'button'
            deleteBtn.dataset.action = 'delete'
            deleteBtn.textContent = 'Delete'

            menu.append(refreshBtn, deleteBtn)
            section.append(menu)
        }

        board.insertBefore(section, addCol)
    })
}

async function loadLane(name) {
    const lane = lanes.find((item) => item.name === name)
    if (!lane) return

    lane.status = 'loading'
    lane.error = ''
    renderLanes()

    try {
        lane.posts = await fetchPosts(name)
        lane.status = 'ready'
    } catch (err) {
        lane.posts = []
        lane.status = 'error'
        lane.error = 'Failed to load posts.'
        console.error(err)
    }

    renderLanes()
}

function deleteLane(name) {
    lanes = lanes.filter((lane) => lane.name !== name)
    openMenu = ''
    renderLanes()
}

form.addEventListener('submit', async (e) => {
    e.preventDefault()

    const name = normalizeSubreddit(input.value)
    if (!name) {
        showAddError('Please enter a subreddit name.')
        return
    }

    if (lanes.some((lane) => lane.name === name)) {
        showAddError('That lane is already open.')
        return
    }

    btnSubmit.disabled = true
    btnSubmit.textContent = 'Checking…'
    addError.hidden = true

    try {
        const exists = await subredditExists(name)
        if (!exists) {
            showAddError('Subreddit not found.')
            return
        }

        lanes.push({ name, status: 'loading', posts: [], error: '' })
        renderLanes()
        dialog.close()
        input.value = ''
        await loadLane(name)
    } catch (err) {
        showAddError('Could not verify subreddit. Try again.')
        console.error(err)
    } finally {
        btnSubmit.disabled = false
        btnSubmit.textContent = 'Add Subreddit'
    }
})

board.addEventListener('click', (e) => {
    const menuBtn = e.target.closest('.btn-menu')
    if (menuBtn) {
        const name = menuBtn.closest('.lane').dataset.name
        openMenu = openMenu === name ? '' : name
        renderLanes()
        return
    }

    const actionBtn = e.target.closest('[data-action]')
    if (!actionBtn) return

    const name = actionBtn.closest('.lane').dataset.name
    if (actionBtn.dataset.action === 'refresh') {
        openMenu = ''
        loadLane(name)
        return
    }

    if (actionBtn.dataset.action === 'delete') {
        deleteLane(name)
    }
})

document.addEventListener('click', (e) => {
    if (!openMenu) return
    if (e.target.closest('.lane-menu') || e.target.closest('.btn-menu')) return
    openMenu = ''
    renderLanes()
})

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !openMenu) return
    openMenu = ''
    renderLanes()
})

renderLanes()
lanes.forEach((lane) => {
    loadLane(lane.name)
})