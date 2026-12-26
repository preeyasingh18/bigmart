import { useEffect, useRef, useState } from 'react'
import { CartIcon, CheckIcon } from './Icons'

// The "Add to Cart" button with feedback:
//   idle   -> "Add to Cart"
//   adding -> "Adding…"  (while the backend saves it)
//   added  -> "Added!"   (green, for a moment, then back to idle)
//
// Props:
//   product  -> the product to add
//   onAdd    -> function that adds it; resolves to true when it was saved
function AddToCartButton({ product, onAdd, className = '' }) {
  const [state, setState] = useState('idle')
  const timer = useRef(null)

  // If the button leaves the screen, cancel the "back to idle" timer
  useEffect(() => () => clearTimeout(timer.current), [])

  async function handleClick() {
    if (state === 'adding') return // ignore double clicks

    setState('adding')
    const saved = await onAdd(product)

    if (saved) {
      setState('added')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setState('idle'), 1800)
    } else {
      setState('idle')
    }
  }

  return (
    <button
      type="button"
      className={`btn ${state === 'added' ? 'btn--added' : 'btn--primary'} ${className}`}
      onClick={handleClick}
      disabled={state === 'adding'}
    >
      {state === 'added' ? <CheckIcon className="btn__icon" /> : <CartIcon className="btn__icon" />}
      {state === 'idle' && 'Add to Cart'}
      {state === 'adding' && 'Adding…'}
      {state === 'added' && 'Added!'}
    </button>
  )
}

export default AddToCartButton
