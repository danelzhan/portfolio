import "./theme.js"
import "./previews.css"
import "./desk.css"

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Vancouver', hour: 'numeric', minute: '2-digit',
})
function updateClock() {
  document.querySelector('#clock').textContent = localTime.format(new Date())
}
updateClock()
setInterval(updateClock, 10000)
document.querySelector('#year').textContent = new Date().getFullYear()

const previews = document.querySelector('#previews')
let active

function positionPreview() {
  if (!active) return
  if (getComputedStyle(previews).position === 'absolute') {
    previews.style.left = ''
    previews.style.top = ''
    return
  }
  const anchor = active.matches('.preview-toggle') ? active.parentElement : active
  const rect = anchor.getBoundingClientRect()
  const height = previews.offsetHeight
  const width = previews.offsetWidth
  const gap = 12
  if (rect.bottom <= 0 || rect.top >= innerHeight) return hidePreview()

  // Keep the hovered row clear, even near the top or bottom of the window.
  const above = rect.top - height - gap
  const below = rect.bottom + gap
  const top = above >= gap || rect.top > innerHeight - rect.bottom ? above : below
  const right = Math.min(document.documentElement.clientWidth - gap, rect.right)
  previews.style.left = Math.max(gap, right - width) + 'px'
  previews.style.top = Math.max(gap, Math.min(top, innerHeight - height - gap)) + 'px'
}

function hidePreview() {
  if (!active) return
  document.getElementById(active.dataset.preview).hidden = true
  if (active.matches('.preview-toggle')) active.setAttribute('aria-expanded', 'false')
  previews.hidden = true
  active = null
}

function showPreview(trigger) {
  if (trigger === active) return
  hidePreview()
  active = trigger
  document.getElementById(trigger.dataset.preview).hidden = false
  if (trigger.matches('.preview-toggle')) trigger.setAttribute('aria-expanded', 'true')
  previews.hidden = false
  positionPreview()
}

for (const row of document.querySelectorAll('[data-preview]')) {
  const button = document.createElement('button')
  button.className = 'preview-toggle'
  button.dataset.preview = row.dataset.preview
  button.setAttribute('aria-controls', row.dataset.preview)
  button.setAttribute('aria-expanded', 'false')
  button.setAttribute('aria-label', 'Preview ' + row.querySelector('strong').textContent)
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>Preview'
  row.closest('li, .timeline > div').append(button)
  button.addEventListener('click', () => active === button ? hidePreview() : showPreview(button))
  button.addEventListener('blur', () => { if (active === button) hidePreview() })

  // Tabbing scrolls rows under a stationary pointer. Keep the focused preview
  // until the visitor actually moves the pointer or leaves the row by keyboard.
  row.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') showPreview(row)
  })
  row.addEventListener('pointerleave', () => {
    if (active === row && !row.matches(':focus-visible')) hidePreview()
  })
  row.addEventListener('focus', () => {
    if (row.matches(':focus-visible')) {
      row.scrollIntoView({ block: 'nearest' })
      showPreview(row)
    }
  })
  const dismiss = () => { if (active === row) hidePreview() }
  row.addEventListener('blur', dismiss)
  if (row.matches('a')) row.addEventListener('click', dismiss)
}

const biztech = document.querySelector('.case-link[data-preview="biztech"]')
const dates = biztech.querySelector('.dates')
const dateRange = dates.textContent
let resetDates
biztech.addEventListener('click', () => {
  clearTimeout(resetDates)
  dates.textContent = 'Coming soon'
  dates.classList.add('pending')
  resetDates = setTimeout(() => {
    dates.textContent = dateRange
    dates.classList.remove('pending')
  }, 2500)
})

document.querySelector('.showcase').addEventListener('pointerenter', () => {
  if (active && getComputedStyle(previews).position === 'absolute') hidePreview()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hidePreview()
})
document.addEventListener('pointerdown', event => {
  if (!active?.contains(event.target)) hidePreview()
})
window.addEventListener('scroll', positionPreview, { passive: true })
window.addEventListener('resize', positionPreview)

const cat = document.querySelector('.cat')
let heartTimer
cat.addEventListener('click', () => {
  cat.classList.add('happy')
  clearTimeout(heartTimer)
  heartTimer = setTimeout(() => cat.classList.remove('happy'), 850)
})

const coffee = document.querySelector('#coffee-break')
const music = coffee.querySelector('audio')
const play = coffee.querySelector('.play')
document.querySelector('.mug').addEventListener('click', () => {
  hidePreview()
  coffee.showModal()
})
coffee.addEventListener('click', event => {
  if (event.target !== coffee) return
  const { left, right, top, bottom } = coffee.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom) coffee.close()
})
coffee.addEventListener('close', () => music.pause())

function updatePlayer() {
  play.classList.toggle('playing', !music.paused)
  play.setAttribute('aria-label', (music.paused ? 'Play ' : 'Pause ') + play.textContent.trim())
}
play.addEventListener('click', async () => {
  if (!music.paused) return music.pause()
  try {
    await music.play()
  } catch (error) {
    if (error.name !== 'AbortError') play.textContent = 'Audio unavailable'
  }
})
music.addEventListener('play', updatePlayer)
music.addEventListener('pause', updatePlayer)
