// Both stores stay available, including in social browsers and on shared devices.
if (/Android/i.test(navigator.userAgent)) {
  for (const group of document.querySelectorAll('.stores')) group.prepend(group.querySelector('.play'))
}
const game = document.querySelector('#game')
const toggle = document.querySelector('#toggle')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let wanted = !motion.matches && !navigator.connection?.saveData
let visible = true
function showState() {
  toggle.setAttribute('aria-label', game.paused ? 'Play gameplay' : 'Pause gameplay')
  toggle.querySelector('path').setAttribute('d', game.paused ? 'M5 3v14l12-7Z' : 'M4 3h4v14H4zM12 3h4v14h-4z')
}
function sync() {
  if (!visible || !wanted || document.hidden) return game.pause()
  game.play().catch(showState)
}
game.addEventListener('play', showState)
game.addEventListener('pause', showState)
game.addEventListener('error', () => {
  toggle.hidden = true
  game.controls = true
  game.src = 'preview.mp4'
}, {once:true})
toggle.onclick = () => {
  wanted = game.paused
  sync()
}
game.controls = false
toggle.hidden = false
document.addEventListener('visibilitychange', sync)
motion.onchange = () => { if (motion.matches) { wanted = false; sync() } }
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }).observe(game)
} else sync()
