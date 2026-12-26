import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useCart } from '../context/cartContext'
import { getErrorMessage } from '../services/api'
import CheckoutSteps from '../components/CheckoutSteps'
import OrderSuccess from '../components/OrderSuccess'
import './AuthForm.css' // reuses the form field styles
import './Checkout.css'

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function Checkout() {
  const { user, loading: authLoading } = useAuth()
  const { cart, loading, placeOrder } = useCart()

  const [name, setName] = useState(null) // null = not typed yet, so show the account name
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null) // set once the order is saved

  // ----- After the order is placed: show the confirmation -----
  if (placedOrder) {
    return <OrderSuccess order={placedOrder} />
  }

  // ----- Before that: the usual checks -----
  if (authLoading || loading) {
    return (
      <div className="page__message" role="status">
        <span className="spinner" aria-hidden="true" />
        Loading checkout…
      </div>
    )
  }

  if (!user) {
    return (
      <div className="page__message">
        <span className="page__message-icon" aria-hidden="true">
          👋
        </span>
        <p className="page__message-title">Log in to check out</p>
        <Link to="/login" className="btn btn--primary">
          Log in
        </Link>
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="page__message">
        <span className="page__message-icon" aria-hidden="true">
          🛒
        </span>
        <p className="page__message-title">Your cart is empty</p>
        <p>Add something to your cart and it will be ready to check out here.</p>
        <Link to="/" className="btn btn--primary">
          Start shopping
        </Link>
      </div>
    )
  }

  const nameValue = name === null ? user.name : name

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setError('')
    setSubmitting(true)

    try {
      // We only send the delivery details. The backend reads the items and
      // prices from the saved cart, then replies with the order it created.
      const order = await placeOrder({ name: nameValue, phone, address })
      setPlacedOrder(order)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <CheckoutSteps current={2} />
      <Link to="/cart" className="back-link">
        ← Back to cart
      </Link>
      <h1 className="page__title">Checkout</h1>

      <div className="checkout">
        <form className="checkout__form" onSubmit={handleSubmit}>
          {error && (
            <p className="auth-card__error" role="alert">
              {error}
            </p>
          )}

          <h2 className="checkout__heading">
            <span className="checkout__number">1</span> Who is it for?
          </h2>

          <label className="field">
            <span className="field__label">Full name</span>
            <input
              className="field__input"
              type="text"
              value={nameValue}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={60}
              required
            />
          </label>

          <label className="field">
            <span className="field__label">Phone number</span>
            <input
              className="field__input"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              placeholder="9876543210"
              maxLength={20}
              required
            />
          </label>

          <h2 className="checkout__heading checkout__heading--next">
            <span className="checkout__number">2</span> Where should we deliver?
          </h2>

          <label className="field">
            <span className="field__label">Delivery address</span>
            <textarea
              className="field__input checkout__address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              autoComplete="street-address"
              rows={4}
              minLength={10}
              maxLength={300}
              required
            />
            <span className="field__hint">House number, street, city and PIN code</span>
          </label>

          <h2 className="checkout__heading checkout__heading--next">
            <span className="checkout__number">3</span> Confirm your order
          </h2>

          <button
            type="submit"
            className="btn btn--accent btn--large checkout__submit"
            disabled={submitting}
          >
            {submitting ? 'Placing order…' : `Place Order · ${formatPrice(cart.total)}`}
          </button>
          <p className="checkout__note">🔒 This is a demo store. No payment is taken.</p>
        </form>

        <aside className="checkout__summary">
          <h2 className="checkout__heading">Order summary</h2>

          <ul className="summary-list">
            {cart.items.map((item) => (
              <li key={item.productId} className="summary-list__item">
                <img className="summary-list__image" src={item.image} alt="" />
                <span className="summary-list__name">
                  {item.name} <span className="summary-list__quantity">× {item.quantity}</span>
                </span>
                <span className="summary-list__price">{formatPrice(item.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="breakdown">
            <div className="breakdown__row">
              <dt>
                Subtotal ({cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'})
              </dt>
              <dd>{formatPrice(cart.total)}</dd>
            </div>
            <div className="breakdown__row">
              <dt>Delivery</dt>
              <dd className="breakdown__free">Free</dd>
            </div>
            <div className="breakdown__row breakdown__row--total">
              <dt>Total</dt>
              <dd>{formatPrice(cart.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  )
}

export default Checkout
