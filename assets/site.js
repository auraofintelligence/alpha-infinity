const menu = document.querySelector('.menu')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  }
})

const clear = document.querySelector('#clear')
if (clear) {
  const reflection = document.querySelector('#reflection')
  clear.hidden = false
  clear.onclick = () => {
    reflection.value = ''
    reflection.focus()
  }
  window.addEventListener('pagehide', () => { reflection.value = '' })
}

const connections = document.querySelector('#connections')
if (connections) {
  const network = document.querySelector('#network')
  const views = document.querySelector('#views')
  const help = document.querySelector('#map-help')
  const nodes = new Map()
  let selected = 'aura'

  function display(mode) {
    const map = mode === 'map'
    network.hidden = help.hidden = !map
    connections.classList.toggle('mapped', map)
    for (const control of views.children) {
      control.setAttribute('aria-pressed', String(control.dataset.view === mode))
    }
    for (const [id, {button, section}] of nodes) {
      button.setAttribute('aria-pressed', String(id === selected))
      section.hidden = map && id !== selected
    }
  }

  for (const group of connections.children) {
    const branch = document.createElement('div')
    branch.className = 'branch'
    const heading = document.createElement('h3')
    heading.textContent = group.dataset.group
    branch.append(heading)
    for (const section of group.children) {
      const button = document.createElement('button')
      button.textContent = section.querySelector('h3').textContent
      button.setAttribute('aria-controls', section.id)
      button.onclick = () => {
        selected = section.id
        history.replaceState(null, '', '#' + selected)
        display('map')
        if (connections.getBoundingClientRect().bottom > innerHeight) {
          connections.scrollIntoView({block:'nearest'})
        }
      }
      branch.append(button)
      nodes.set(section.id, {button, section})
    }
    document.querySelector('#branches').append(branch)
  }

  for (const control of views.children) control.onclick = () => display(control.dataset.view)
  views.hidden = false
  function followLink() {
    const id = location.hash.slice(1)
    if (nodes.has(id)) selected = id
    display('map')
    if (nodes.has(id)) nodes.get(id).section.scrollIntoView({behavior:'instant'})
  }
  window.addEventListener('hashchange',followLink)
  followLink()
}

// Old dashboard fragments lead to the corresponding subject in the new account.
if (document.querySelector('.hero')) {
  const moved = {ignition:'origins.html', architecture:'projects.html',finance:'projects.html#braid',
    agents:'aura.html',contracts:'ownership.html',roadmap:'sources.html'}
  const key = location.hash.substring(1)
  if (Object.hasOwn(moved,key)) location.replace(moved[key])
}
if (location.hash.startsWith('#slip-')) {
  const slip = document.getElementById(location.hash.slice(1))
  if (slip) slip.open = true
}
function showName() {
  if (location.hash === '#foundation-name') {
    const word = document.getElementById('foundation-name')
    if (word) word.open = true
  }
}
showName()
window.addEventListener('hashchange',showName)
