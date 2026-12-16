const dropdown = document.getElementById('dropdown')
const trigger = document.getElementById('dropdown-trigger')
const label = document.getElementById('dropdown-label')
const menu = document.getElementById('dropdown-menu')
const items = menu.querySelectorAll('.dropdown-item')

function isOpen() {
  return !menu.hidden
}

function open() {
  menu.hidden = false
  dropdown.classList.add('is-open')
  trigger.setAttribute('aria-expanded', 'true')
}

function close() {
  menu.hidden = true
  dropdown.classList.remove('is-open')
  trigger.setAttribute('aria-expanded', 'false')
}

function toggle() {
  if (isOpen()) close()
  else open()
}

function selectItem(item) {
  items.forEach((el) => el.classList.remove('is-selected'))
  item.classList.add('is-selected')
  label.textContent = item.textContent.trim()
  close()
}

trigger.addEventListener('click', (e) => {
  e.stopPropagation()
  toggle()
})

menu.addEventListener('click', (e) => {
  const item = e.target.closest('.dropdown-item')
  if (!item || !menu.contains(item)) return
  e.stopPropagation()
  selectItem(item)
})

document.addEventListener('click', () => {
  if (isOpen()) close()
})

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    close()
    trigger.focus()
  }
})