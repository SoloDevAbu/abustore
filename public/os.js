// Highlights the visitor's operating system on the Downloads page. The page is complete without it.
(() => {
  const hint = (navigator.userAgentData?.platform || navigator.platform || '') + ' ' + navigator.userAgent
  if (/Android|iPhone|iPad|CrOS/i.test(hint) || (/Mac/.test(hint) && navigator.maxTouchPoints > 1)) return
  const os = /Win/i.test(hint) ? 'windows' : /Mac/i.test(hint) ? 'mac' : /Linux|X11/i.test(hint) ? 'linux' : ''
  const section = os && document.querySelector('[data-platform="' + os + '"]')
  if (!section) return
  section.classList.add('detected')
  section.querySelector('.your-computer').hidden = false
  section.parentElement.prepend(section)
})()
