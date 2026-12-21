const $ = s => document.querySelector(s)
const steps = [...document.querySelectorAll('.switch button')]
const run = $('#run')
let timer

function render(passed) {
  clearTimeout(timer)
  run.removeAttribute('aria-disabled')
  run.textContent = passed ? '重新演示' : '模拟补交'
  $('.stage').classList.toggle('checked', passed)
  $('#status').textContent = passed ? '已找到文件，复验通过' : '未找到文件，已请求补交'
  steps.forEach((step,i) => step.setAttribute('aria-pressed', String(Boolean(i) === passed)))
  $('#zoom img').src = $('#zoom').href = passed ? 'assets/after.webp' : 'assets/before.webp'
  $('#zoom img').alt = passed ? '内测界面显示本次复验通过，发现问题 1，复验通过 1' : '内测界面显示等待 AI 修正，发现问题 1，复验通过 0'
  $('.result').textContent = passed ? '复验找到了明细，拼片归位。账目金额仍需核对。' : '拼片分开，表示还在等 AI 补交对账明细。'
}
run.hidden = $('.switch').hidden = false
steps.forEach((step,i) => step.addEventListener('click', () => render(Boolean(i))))
run.addEventListener('click', () => {
  if (run.hasAttribute('aria-disabled')) return
  if ($('.stage').classList.contains('checked')) return render(false)
  run.setAttribute('aria-disabled','true')
  $('#status').textContent = '文件已补交，正在复验…'
  run.textContent = '复验中…'
  timer = setTimeout(() => render(true), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 940)
})

const modal = $('dialog')
const video = $('video')
$('.watch').addEventListener('click', event => {
  if (!modal.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  modal.showModal()
  video.play().catch(() => {})
})
$('dialog button').onclick = () => modal.close()
modal.onclick = e => { if (e.target === modal) modal.close() }
modal.onclose = () => { video.pause(); video.currentTime = 0 }

const copy = $('#copy')
copy.hidden = !navigator.clipboard
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText($('pre code').textContent)
    copy.textContent = '已复制，请替换项目路径'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('pre code'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    copy.textContent = '请手动复制所选命令'
  }
  setTimeout(() => { copy.textContent = '复制命令' }, 2400)
}
if (location.hash === '#film' && modal.showModal) {
  modal.showModal()
  modal.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search), { once: true })
}
