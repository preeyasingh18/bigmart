import { useState } from 'react'
import { useLocation, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom'
import { SearchIcon } from './Icons'

// The search box in the header.
//
// The search text is kept in the URL, like /?q=lamp. The home page reads it
// from there and filters the products. Keeping it in the URL means the search
// survives a refresh and can be shared as a link.
//
// - On the home page: results update as you type.
// - On any other page: press Enter to go to the home page with your search.
//
// The box keeps its own copy of the text ("text") so typing always feels
// instant, and copies it to the URL after each change.
function SearchBar() {
  const navigate = useNavigate()
  const location = useLocation()
  const navigationType = useNavigationType() // 'PUSH', 'REPLACE' or 'POP' (back/forward)
  const [params] = useSearchParams()

  const onHome = location.pathname === '/'
  const urlText = onHome ? params.get('q') || '' : ''

  const [text, setText] = useState(urlText)
  const [seenKey, setSeenKey] = useState(location.key)

  // When the page changes for a reason other than typing here (a link was
  // clicked, Back was pressed, "Show all products"...), make the box match the URL.
  if (location.key !== seenKey) {
    setSeenKey(location.key)
    const causedByTyping = location.state?.fromSearch && navigationType !== 'POP'
    if (!causedByTyping) setText(urlText)
  }

  function showResults(value, replace) {
    // Keep other settings already in the URL, such as the chosen category
    const next = new URLSearchParams(onHome ? params : undefined)
    if (value) next.set('q', value)
    else next.delete('q')

    const search = next.toString()
    navigate(
      { pathname: '/', search: search ? `?${search}` : '' },
      { replace, state: { fromSearch: true } },
    )
  }

  function handleChange(event) {
    setText(event.target.value)
    if (onHome) showResults(event.target.value, true)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!onHome) showResults(text.trim(), false)
  }

  function handleClear() {
    setText('')
    if (onHome) showResults('', true)
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <SearchIcon className="search__icon" />
      <input
        className="search__input"
        type="search"
        value={text}
        onChange={handleChange}
        placeholder="Search for headphones, lamps, shoes…"
        aria-label="Search products"
      />
      {text && (
        <button type="button" className="search__clear" onClick={handleClear} aria-label="Clear search">
          ×
        </button>
      )}
    </form>
  )
}

export default SearchBar
