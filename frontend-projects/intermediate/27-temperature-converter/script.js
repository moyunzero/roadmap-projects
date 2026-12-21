const form = document.getElementById('converter-form')
const tempInput = document.getElementById('temp-input')
const fromUnit = document.getElementById('from-unit')
const toUnit = document.getElementById('to-unit')
const btnConvert = document.getElementById('btn-convert')
const resultEl = document.getElementById('result')

const UNIT_LABEL = {
  fahrenheit: 'Fahrenheit',
  celsius: 'Celsius',
  kelvin: 'Kelvin',
}

function hasValidTemperature() {
  const raw = tempInput.value.trim()
  if (raw === '') return false
  return Number.isFinite(Number(raw))
}

function updateConvertButton() {
  const ready =
    hasValidTemperature() && fromUnit.value !== '' && toUnit.value !== ''
  btnConvert.disabled = !ready
}

function toCelsius(value, unit) {
  if (unit === 'celsius') return value
  if (unit === 'fahrenheit') return ((value - 32) * 5) / 9
  if (unit === 'kelvin') return value - 273.15
  return value
}

function fromCelsius(celsius, unit) {
  if (unit === 'celsius') return celsius
  if (unit === 'fahrenheit') return (celsius * 9) / 5 + 32
  if (unit === 'kelvin') return celsius + 273.15
  return celsius
}

function formatNumber(value) {
  return Number(value.toFixed(1))
}

function formatInputNumber(raw) {
  const number = Number(raw)
  return Number.isInteger(number) ? String(number) : String(number)
}

tempInput.addEventListener('input', updateConvertButton)
fromUnit.addEventListener('change', updateConvertButton)
toUnit.addEventListener('change', updateConvertButton)

form.addEventListener('submit', (event) => {
  event.preventDefault()
  if (btnConvert.disabled) return

  const raw = tempInput.value.trim()
  const value = Number(raw)
  const from = fromUnit.value
  const to = toUnit.value
  const converted = fromCelsius(toCelsius(value, from), to)

  resultEl.hidden = false
  resultEl.textContent = `${formatInputNumber(raw)} ${UNIT_LABEL[from]} is ${formatNumber(converted)} ${UNIT_LABEL[to]}`
})

updateConvertButton()