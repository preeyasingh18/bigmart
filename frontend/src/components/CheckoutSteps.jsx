import { CheckIcon } from './Icons'
import './CheckoutSteps.css'

const STEPS = ['Cart', 'Delivery details', 'Order placed']

// The progress path shown on the Cart and Checkout pages:
//   (1) Cart  ──  (2) Delivery details  ──  (3) Order placed
// "current" is the step the shopper is on: 1, 2 or 3.
function CheckoutSteps({ current }) {
  return (
    <ol className="steps" aria-label="Checkout progress">
      {STEPS.map((label, index) => {
        const number = index + 1
        const state = number < current ? 'done' : number === current ? 'current' : 'todo'

        return (
          <li
            key={label}
            className={`steps__item steps__item--${state}`}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="steps__circle">
              {state === 'done' ? <CheckIcon className="steps__check" /> : number}
            </span>
            <span className="steps__label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default CheckoutSteps
