const filters = document.querySelector('.filters')
if (filters) {
  filters.hidden = false
  const filter = selected => {
    for (const button of filters.children) button.setAttribute('aria-pressed', String(button === selected))
    for (const game of document.querySelectorAll('#games .card')) {
      game.hidden = selected !== filters.firstElementChild && game.dataset.status !== selected.textContent
    }
  }
  filters.addEventListener('click', event => {
    if (event.target.matches('button')) filter(event.target)
  })
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1))
    if (target?.matches('.card[hidden]')) {
      filter(filters.firstElementChild)
      target.scrollIntoView()
    }
  })
}
const modal = document.querySelector('dialog')
if (modal && modal.showModal) {
  const slides = [...document.querySelectorAll('.shots a')]
  const picture = modal.querySelector('img')
  const [close, prev, next] = modal.querySelectorAll('button')
  let index = 0
  function show(number) {
    index = (number + slides.length) % slides.length
    picture.src = slides[index].href
    picture.alt = slides[index].querySelector('img').alt
    modal.querySelector('output').textContent = (index + 1) + ' / ' + slides.length + ' · ' + picture.alt
  }
  slides.forEach((link,i) => link.addEventListener('click', e => {
    if(e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    show(i)
    modal.showModal()
  }))
  prev.onclick = () => show(index - 1)
  next.onclick = () => show(index + 1)
  close.onclick = () => modal.close()
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') prev.click()
    if (e.key === 'ArrowRight') next.click()
  })
  modal.onclick = e => { if(e.target === modal) modal.close() }
}
