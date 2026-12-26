import { Link } from 'react-router-dom'
import CheckoutSteps from './CheckoutSteps'
import './OrderSuccess.css'

const CONFETTI_COLORS = ['#4f46e5', '#f59e0b', '#ec4899', '#10b981', '#8b5cf6']

// 24 confetti pieces, each with its own position, colour and timing.
// The numbers are spread out with simple maths so no two pieces look alike.
const CONFETTI = Array.from({ length: 24 }, (_, index) => ({
  left: `${(index * 41) % 100}%`,
  background: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  animationDelay: `${(index % 8) * 0.12}s`,
  animationDuration: `${2.2 + (index % 5) * 0.3}s`,
  borderRadius: index % 3 === 0 ? '50%' : '2px',
}))

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

// The celebration shown after an order is saved.
// "order" is the order the backend sent back: { id, items, total, shipping }
function OrderSuccess({ order }) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <CheckoutSteps current={4} />

      <div className="success" role="status">
        <div className="success__confetti" aria-hidden="true">
          {CONFETTI.map((style, index) => (
            <span key={index} className="success__piece" style={style} />
          ))}
        </div>

        {/* Animated tick: the circle draws itself, then the tick */}
        <svg className="success__tick" viewBox="0 0 52 52" aria-hidden="true">
          <circle className="success__tick-circle" cx="26" cy="26" r="24" fill="none" />
          <path className="success__tick-mark" fill="none" d="M15 27l7.5 7.5L38 19" />
        </svg>

        <h1 className="success__title">Order placed, thank you! 🎉</h1>
        <p className="success__text">
          Thanks for shopping with BigMart, {order.shipping.name}. Your order is confirmed.
        </p>

        <p className="success__label">Your order ID</p>
        <p className="success__id">{order.id}</p>

        <ul className="success__items">
          {order.items.map((item) => (
            <li key={item.productId} className="success__item">
              <span>
                {item.name} <span className="success__quantity">× {item.quantity}</span>
              </span>
              <span>{formatPrice(item.lineTotal)}</span>
            </li>
          ))}
          <li className="success__item success__item--total">
            <span>
              Total ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
            <span>{formatPrice(order.total)}</span>
          </li>
        </ul>

        <p className="success__address">
          <strong>Delivering to</strong>
          {order.shipping.address}
        </p>

        <Link to="/" className="btn btn--primary btn--large">
          Continue shopping
        </Link>
      </div>
    </>
  )
}

export default OrderSuccess
