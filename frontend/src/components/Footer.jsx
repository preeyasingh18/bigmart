import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogoMark } from './Icons'
import './Footer.css'

const PAYMENT_METHODS = ['UPI', 'Cards', 'Net Banking', 'Cash on Delivery']

// "scrollToProducts" tells the home page to scroll down to the product grid
const toCategory = (category) => ({ pathname: '/', search: `?category=${category}` })
const SCROLL_STATE = { scrollToProducts: true }

const YEAR = new Date().getFullYear()

function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  // NOTE: this is a demo. The email address is not sent or saved anywhere yet.
  function handleSubscribe(event) {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/" className="logo footer__logo">
            <LogoMark className="logo__mark" />
            <span>BigMart</span>
          </Link>
          <p className="footer__tagline">Everything you love, right at your doorstep.</p>
        </div>

        <nav className="footer__column" aria-label="Shop">
          <h2 className="footer__heading">Shop</h2>
          <Link to="/" state={SCROLL_STATE}>
            All products
          </Link>
          <Link to={toCategory('electronics')} state={SCROLL_STATE}>
            Electronics
          </Link>
          <Link to={toCategory('accessories')} state={SCROLL_STATE}>
            Accessories
          </Link>
          <Link to={toCategory('home')} state={SCROLL_STATE}>
            Home &amp; Living
          </Link>
        </nav>

        <nav className="footer__column" aria-label="Your account">
          <h2 className="footer__heading">Your account</h2>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/login">Log in</Link>
          <Link to="/signup">Create account</Link>
        </nav>

        <div className="footer__column">
          <h2 className="footer__heading">Contact</h2>
          <a href="mailto:support@bigmart.example">support@bigmart.example</a>
          <span>Support, 24 hours a day</span>
          <span>Easy 7-day returns</span>
        </div>

        <div className="footer__newsletter">
          <h2 className="footer__heading">Stay in the loop</h2>
          {subscribed ? (
            <p className="footer__thanks" role="status">
              🎉 Thank you! You’re on the list.
            </p>
          ) : (
            <>
              <p className="footer__text">New arrivals and special offers, straight to your inbox.</p>
              <form className="footer__form" onSubmit={handleSubscribe}>
                <input
                  className="footer__input"
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="btn btn--accent">
                  Subscribe
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {YEAR} BigMart. A demo store, no real payments are taken.</p>
        <ul className="footer__payments" aria-label="Payment methods">
          <li className="footer__secure">🔒 Secure payments</li>
          {PAYMENT_METHODS.map((method) => (
            <li key={method} className="footer__payment">
              {method}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
