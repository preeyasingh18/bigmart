import { Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useCart } from '../context/cartContext'
import CheckoutSteps from '../components/CheckoutSteps'
import './Cart.css'

const MAX_QUANTITY = 99

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

function Cart() {
  const { user, loading: authLoading } = useAuth()
  const { cart, loading, busy, updateQuantity, removeFromCart } = useCart()

  if (authLoading || loading) {
    return (
      <div className="page__message" role="status">
        <span className="spinner" aria-hidden="true" />
        Loading your cart…
      </div>
    )
  }

  if (!user) {
    return (
      <div className="page__message">
        <span className="page__message-icon" aria-hidden="true">
          👋
        </span>
        <p className="page__message-title">Log in to see your cart</p>
        <p>Your cart is saved to your BigMart account, so it follows you everywhere.</p>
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
        <p>Let’s find something you’ll love.</p>
        <Link to="/" className="btn btn--primary">
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <>
      <CheckoutSteps current={1} />
      <h1 className="page__title">Your cart</h1>

      <div className="cart">
        <ul className="cart__items">
          {cart.items.map((item) => (
            <li key={item.productId} className="cart-item">
              <Link to={`/products/${item.productId}`}>
                <img className="cart-item__image" src={item.image} alt={item.name} />
              </Link>

              <div className="cart-item__info">
                <Link to={`/products/${item.productId}`} className="cart-item__name">
                  {item.name}
                </Link>
                <p className="cart-item__price">{formatPrice(item.price)} each</p>

                <div className="cart-item__controls">
                  <div className="quantity">
                    <button
                      type="button"
                      className="quantity__button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      disabled={busy || item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="quantity__value" aria-label="Quantity">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="quantity__button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      disabled={busy || item.quantity >= MAX_QUANTITY}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.productId)}
                    disabled={busy}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <p className="cart-item__total">{formatPrice(item.lineTotal)}</p>
            </li>
          ))}
        </ul>

        <aside className="cart__summary">
          <h2 className="cart__summary-title">Order summary</h2>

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

          <Link to="/checkout" className="btn btn--primary btn--large cart__checkout">
            Proceed to Checkout →
          </Link>
          <Link to="/" className="cart__continue">
            Continue shopping
          </Link>
          <p className="cart__secure">🔒 Secure checkout · 🔁 Easy 7-day returns</p>
        </aside>
      </div>
    </>
  )
}

export default Cart
