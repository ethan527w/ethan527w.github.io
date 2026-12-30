const clock = document.getElementById('clock')
const cycles = document.getElementById('cycles')
const output = document.getElementById('latency')
function refresh() {
  const ns = 1000 * Number(cycles.value) / Number(clock.value)
  output.value = Number(ns.toFixed(2)) + ' ns'
  document.getElementById('clock-text').value = clock.value + ' MHz'
  document.getElementById('cycle-text').value = cycles.value
}
clock.addEventListener('input', refresh)
cycles.addEventListener('input', refresh)
document.getElementById('restore').addEventListener('click', () => {
  clock.value = 100
  cycles.value = 32
  refresh()
})
refresh()
