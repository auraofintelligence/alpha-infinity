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
      const sprite = document.createElement('span')
      sprite.className = 'sprite'
      sprite.style.backgroundPosition = (nodes.size % 3 * 50) + '% ' + [0,47.5,97][Math.floor(nodes.size / 3)] + '%'
      sprite.setAttribute('aria-hidden','true')
      button.append(sprite,section.querySelector('h3').textContent)
      button.setAttribute('aria-controls', section.id)
      button.onclick = () => {
        selected = section.id
        history.replaceState(null, '', '#' + selected)
        display('map')
        if (connections.getBoundingClientRect().bottom > innerHeight) {
          connections.scrollIntoView({block:'center'})
        }
      }
      branch.append(button)
      nodes.set(section.id, {button, section})
    }
    document.querySelector('#branches').append(branch)
  }

  for (const control of views.children) control.onclick = () => display(control.dataset.view)
  views.hidden = false
  const back = document.createElement('button')
  back.className = 'outline map-back'
  back.textContent = 'Back to the projects'
  back.onclick = () => {
    nodes.get(selected).button.focus({preventScroll:true})
    network.scrollIntoView({block:'center'})
  }
  connections.after(back)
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
if (document.querySelector('.opening')) {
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

function openSource(){
  const target = document.getElementById(location.hash.slice(1))
  if (target?.matches('.bibliography details')) target.open = true
}
openSource()
window.addEventListener('hashchange',openSource)

const budget = document.querySelector('[data-budget]')
if (budget) {
  const personal = budget.querySelector('#personal')
  const shared = budget.querySelector('#shared')
  const hours = budget.querySelector('.hours')
  const hourLabel = n => n + (n === 1 ? ' hour' : ' hours')
  function splitDay(){
    const rest = Number(personal.value)
    shared.max = String(7 - rest)
    shared.value = String(Math.min(Number(shared.value), 7 - rest))
    shared.disabled = rest === 7
    const teaching = Number(shared.value)
    const growing = 7 - teaching - rest
    budget.querySelector('#your-time').textContent = hourLabel(rest)
    budget.querySelector('#their-time').textContent = hourLabel(teaching)
    hours.replaceChildren()
    for (let i=0;i<8;i++) {
      const slot = document.createElement('span')
      slot.className = i < rest ? 'rest' : i < rest+teaching ? 'teach' : i < 7 ? 'grow' : 'service'
      hours.append(slot)
    }
    budget.querySelector('.result').textContent = 'After maintenance, you have ' + hourLabel(growing) + ' left for planting. Over four weeks that gives you ' + hourLabel(4*rest) + ' to yourself, ' + hourLabel(4*teaching) + ' to teach and ' + hourLabel(4*growing) + ' to grow seedlings.'
  }
  budget.addEventListener('input',splitDay)
  splitDay()
  budget.hidden = false
}

const screening = document.querySelector('#screen')
if (screening) {
  const audience = screening.querySelector('select')
  function checkScreening(){
    const missing = [...screening.querySelectorAll('input:not(:checked)')].map(el=>el.parentElement.textContent.trim().toLowerCase())
    const ready = audience.selectedIndex === 0 && !missing.length
    screening.classList.toggle('ready',ready)
    screening.querySelector('#projector-state').textContent = ready ? 'Ready to screen' : 'On hold'
    screening.querySelector('.result').textContent = audience.selectedIndex
      ? (audience.selectedIndex === 1 ? 'An online release reaches a different audience.' : 'The licence covers one showing.') + ' Ask the filmmaker and contributors about the new use.'
      : missing.length ? 'Still to confirm — ' + missing.join(', ') + '.' : 'All three checks are complete. The agreed screening can go ahead. Online use still needs a separate agreement.'
  }
  screening.addEventListener('change',checkScreening)
  checkScreening()
  screening.hidden = false
}


const sky = document.querySelector('#sky')
if (sky) {
  const dates = document.querySelector('#dates')
  dates.hidden = false
  for (const button of dates.children) button.onclick = () => {
    const track = button.dataset.track
    sky.dataset.active = track
    sky.querySelector('img').hidden = track !== 'mark'
    for (const key of dates.children) key.setAttribute('aria-pressed', String(key === button))
    for (const copy of document.querySelectorAll('[data-caption]')) copy.hidden = copy.dataset.caption !== track
    for (const layer of sky.querySelectorAll('.full')) layer.classList.toggle('current',layer.classList.contains('y'+track))
  }
}
