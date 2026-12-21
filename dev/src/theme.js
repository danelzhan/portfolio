const themeButton = document.querySelector('#theme')
const root = document.documentElement
function updateThemeLabel() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  themeButton.setAttribute('aria-label', `Switch to ${next} mode`)
}
updateThemeLabel()
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  updateThemeLabel()
  try { localStorage.setItem('theme', root.dataset.theme) } catch {}
})
