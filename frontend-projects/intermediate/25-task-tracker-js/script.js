const form = document.getElementById('task-form')
const input = document.getElementById('task-input')
const list = document.getElementById('task-list')
const emptyHint = document.getElementById('empty-hint')

let tasks = [
//   { id: 1, description: 'New task is created and added to the list', completed: false },
//   { id: 2, description: 'Clicking the checkbox toggles the completeness', completed: false },
//   { id: 3, description: 'Delete button will delete the task from the list', completed: false },
//   { id: 4, description: 'Complete tasks show at the end with strikethrough', completed: true },
//   { id: 5, description: 'Marking in-complete will put it back in pending list', completed: true },
]

let nextId = 1

function sortedTasks() {
  const pending = tasks.filter((t) => !t.completed)
  const done = tasks.filter((t) => t.completed)
  return [...pending, ...done]
}

function renderTasks() {
  list.replaceChildren()

  const rows = sortedTasks()
  emptyHint.hidden = rows.length > 0

  rows.forEach((task) => {
    const li = document.createElement('li')
    li.className = 'task-item' + (task.completed ? ' is-completed' : '')
    li.dataset.id = String(task.id)

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = task.completed
    checkbox.setAttribute('aria-label', task.completed ? 'Mark incomplete' : 'Mark complete')

    const span = document.createElement('span')
    span.className = 'task-text'
    span.textContent = task.description

    const del = document.createElement('button')
    del.type = 'button'
    del.className = 'btn-delete'
    del.setAttribute('aria-label', 'Delete task')
    del.textContent = '🗑'

    li.append(checkbox, span, del)
    list.append(li)
  })
}

function addTask(description) {
  tasks.push({
    id: nextId,
    description,
    completed: false,
  })
  nextId += 1
  renderTasks()
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id)
  if (!task) return
  task.completed = !task.completed
  renderTasks()
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id)
  renderTasks()
}

form.addEventListener('submit', (e) => {
  e.preventDefault()
  const description = input.value.trim()
  if (!description) return
  addTask(description)
  input.value = ''
  input.focus()
})

list.addEventListener('change', (e) => {
  if (e.target.type !== 'checkbox') return
  const li = e.target.closest('.task-item')
  if (!li) return
  toggleTask(Number(li.dataset.id))
})

list.addEventListener('click', (e) => {
  const del = e.target.closest('.btn-delete')
  if (!del) return
  const li = del.closest('.task-item')
  if (!li) return
  deleteTask(Number(li.dataset.id))
})

renderTasks()