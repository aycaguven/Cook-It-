import { API_KEY } from './config.js'

const API_BASE = 'https://api.spoonacular.com/recipes/findByIngredients'

const getApiKey = () => API_KEY.trim()

const escapeHtml = (s) => {
  const el = document.createElement('div')
  el.textContent = s
  return el.innerHTML
}

const getSpoonacularRecipeUrl = (recipe) => {
  const slug = String(recipe.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `https://spoonacular.com/recipes/${slug}-${recipe.id}`
}

const normalizeIngredients = (raw) => {
  return raw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
}

const sortRecipes = (recipes) => {
  return [...recipes].sort((a, b) => {
    const aZero = a.missedIngredientCount === 0
    const bZero = b.missedIngredientCount === 0
    if (aZero && !bZero) return -1
    if (!aZero && bZero) return 1
    return a.missedIngredientCount - b.missedIngredientCount
  })
}

const fetchRecipes = async (ingredientList) => {
  const key = getApiKey()
  if (!key) {
    const err = new Error('NO_KEY')
    err.code = 'NO_KEY'
    throw err
  }

  const ingredients = ingredientList.join(',')
  const params = new URLSearchParams({
    apiKey: key,
    ingredients,
    number: '10',
    ranking: '1'
  })
  const url = `${API_BASE}?${params.toString()}`
  const res = await fetch(url)

  if (res.status === 402) {
    const err = new Error('QUOTA')
    err.code = 'QUOTA'
    throw err
  }

  if (!res.ok) {
    let detail = ''
    try {
      const j = await res.json()
      if (typeof j.message === 'string') detail = j.message
    } catch {
      /* ignore non-JSON body */
    }
    const err = new Error('HTTP')
    err.code = 'HTTP'
    err.status = res.status
    err.detail = detail
    throw err
  }

  return res.json()
}

const fetchRecipeSourceUrl = async (recipeId) => {
  const key = getApiKey()
  if (!key) return null
  const params = new URLSearchParams({ apiKey: key })
  const res = await fetch(
    `https://api.spoonacular.com/recipes/${recipeId}/information?${params.toString()}`
  )
  if (!res.ok) return null
  const data = await res.json()
  return data.sourceUrl || null
}

const handleOpenRecipeSource = async (recipe) => {
  if (recipe.sourceUrl) {
    window.open(recipe.sourceUrl, '_blank', 'noopener,noreferrer')
    return
  }
  const id = recipe.id
  try {
    const sourceUrl = await fetchRecipeSourceUrl(id)
    window.open(
      sourceUrl || getSpoonacularRecipeUrl(recipe),
      '_blank',
      'noopener,noreferrer'
    )
  } catch {
    window.open(getSpoonacularRecipeUrl(recipe), '_blank', 'noopener,noreferrer')
  }
}

const renderRecipeCard = (recipe, index) => {
  const isExact = recipe.missedIngredientCount === 0
  const badge = isExact
    ? '<span class="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">Full match</span>'
    : `<span class="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">${recipe.missedIngredientCount} ingredient(s) missing</span>`

  const missedList =
    recipe.missedIngredients && recipe.missedIngredients.length > 0
      ? `<ul class="mt-2 list-inside list-disc text-sm text-stone-600">${recipe.missedIngredients
          .map((m) => `<li>${escapeHtml(m.name || m.original || '')}</li>`)
          .join('')}</ul>`
      : '<p class="mt-2 text-sm text-stone-500">No missing ingredients</p>'

  const imgSrc = recipe.image || `https://placehold.co/400x240/fbbf24/1c1917?text=${encodeURIComponent(recipe.title)}`

  return `
    <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-md transition hover:shadow-lg">
      <div class="relative aspect-[4/3] w-full overflow-hidden bg-amber-50">
        <img
          src="${escapeHtml(imgSrc)}"
          alt="${escapeHtml(recipe.title)}"
          class="h-full w-full object-cover"
          loading="lazy"
          width="400"
          height="240"
        />
        <div class="absolute left-3 top-3">${badge}</div>
      </div>
      <div class="flex flex-1 flex-col p-4">
        <h3 class="text-lg font-semibold text-stone-900">${escapeHtml(recipe.title)}</h3>
        <p class="mt-1 text-xs font-medium uppercase tracking-wide text-stone-500">Missing ingredients</p>
        ${missedList}
        <div class="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            class="recipe-source-btn inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            data-recipe-index="${index}"
            aria-label="Open source website for ${escapeHtml(recipe.title)}"
          >
            View recipe source
          </button>
        </div>
      </div>
    </article>
  `
}

const renderResults = (recipes) => {
  const grid = document.getElementById('results-grid')
  const meta = document.getElementById('results-meta')
  const section = document.getElementById('results-section')

  const sorted = sortRecipes(recipes)
  grid.innerHTML = sorted.map((r, i) => renderRecipeCard(r, i)).join('')
  meta.textContent = `${sorted.length} recipe(s) listed. Full matches show the green badge first.`

  section.classList.remove('hidden')

  sorted.forEach((recipe, index) => {
    const btn = grid.querySelector(`[data-recipe-index="${index}"]`)
    btn?.addEventListener('click', () => {
      handleOpenRecipeSource(recipe)
    })
  })
}

const renderNoResults = (message) => {
  const grid = document.getElementById('results-grid')
  const meta = document.getElementById('results-meta')
  const section = document.getElementById('results-section')
  if (!grid || !meta || !section) return

  meta.textContent = ''
  grid.innerHTML = `<div class="col-span-full rounded-2xl border border-amber-100 bg-white/90 px-6 py-12 text-center text-stone-600">${escapeHtml(message)}</div>`
  section.classList.remove('hidden')
}

const setLoading = (isLoading) => {
  const el = document.getElementById('loading-state')
  if (!el) return
  if (isLoading) {
    el.classList.remove('hidden')
    el.setAttribute('aria-busy', 'true')
  } else {
    el.classList.add('hidden')
    el.setAttribute('aria-busy', 'false')
  }
}

const setErrorMessage = (message, visible) => {
  const el = document.getElementById('error-banner')
  if (!el) return
  if (visible && message) {
    el.textContent = message
    el.classList.remove('hidden')
  } else {
    el.textContent = ''
    el.classList.add('hidden')
  }
}

const clearEmptyWarning = () => {
  const w = document.getElementById('empty-warning')
  if (!w) return
  w.textContent = ''
  w.classList.add('hidden')
}

const showEmptyWarning = (text) => {
  const w = document.getElementById('empty-warning')
  if (!w) return
  w.textContent = text
  w.classList.remove('hidden')
}

const getErrorTextForHttp = (status, detail) => {
  if (status === 401 || status === 403) {
    return 'API key was rejected. Check config.js — copy the key exactly inside quotes with no extra spaces. You can create a new key in your Spoonacular account.'
  }
  if (status === 404) {
    return 'API endpoint not found. Make sure you are using the latest version of the app.'
  }
  if (status === 429) {
    return 'Too many requests. Please try again in a moment.'
  }
  const extra = detail ? ` ${detail}` : ''
  return `The server returned an error (code ${status}).${extra}`
}

const handleSearch = async () => {
  const input = document.getElementById('ingredients-input')
  if (!input) return

  const raw = input.value || ''
  const list = normalizeIngredients(raw)

  clearEmptyWarning()
  setErrorMessage('', false)
  document.getElementById('results-section')?.classList.add('hidden')

  if (list.length === 0) {
    showEmptyWarning('Please enter at least one ingredient')
    return
  }

  if (!getApiKey()) {
    setErrorMessage(
      'Missing API key. Add your Spoonacular key to config.js (developer setup).',
      true
    )
    return
  }

  setLoading(true)

  try {
    const data = await fetchRecipes(list)
    if (!Array.isArray(data) || data.length === 0) {
      setErrorMessage('', false)
      renderNoResults(
        'No recipes matched these ingredients. Try English ingredient names (e.g. spinach, chicken) or add more items separated by commas.'
      )
      return
    }
    renderResults(data)
  } catch (err) {
    if (err && err.code === 'NO_KEY') {
      setErrorMessage(
        'Missing API key. Add your key to config.js.',
        true
      )
      return
    }
    if (err && err.code === 'QUOTA') {
      setErrorMessage(
        'API quota exceeded or payment required (HTTP 402). Check your Spoonacular plan.',
        true
      )
      return
    }
    if (err && err.code === 'HTTP') {
      setErrorMessage(getErrorTextForHttp(err.status, err.detail), true)
      return
    }
    const isNetworkError =
      err instanceof TypeError && err.message === 'Failed to fetch'
    if (isNetworkError) {
      setErrorMessage(
        'Could not connect. Check your internet connection; corporate networks or browser extensions may block the request.',
        true
      )
      return
    }
    setErrorMessage('Something went wrong. Please try again.', true)
  } finally {
    setLoading(false)
  }
}

const handleSearchClick = () => {
  handleSearch()
}

const init = () => {
  const btn = document.getElementById('search-button')
  const input = document.getElementById('ingredients-input')

  btn?.addEventListener('click', handleSearchClick)
  btn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleSearchClick()
    }
  })

  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSearch()
    }
  })
}

init()
