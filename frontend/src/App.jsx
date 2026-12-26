import { useEffect } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './context/authContext'
import { useCart } from './context/cartContext'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import NotFound from './pages/NotFound'
import SearchBar from './components/SearchBar'
import Footer from './components/Footer'
import { CartIcon, LogoMark } from './components/Icons'
import './App.css'

// App is the frame shared by every page: the header and footer stay put,
// and <Routes> swaps the page in between based on the URL.
function App() {
  const { user, loading, logout } = useAuth()
  const { cart, notice } = useCart()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Start each new page at the top (otherwise the scroll position carries over)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  async function handleLogout() {
    try {
      await logout()
      navigate('/')
    } catch {
      alert('We couldn’t log you out of BigMart. Check that the backend is running, then try again.')
    }
  }

  // "Priya Singh" -> "Priya"
  const firstName = user ? user.name.trim().split(/\s+/)[0] : ''

  return (
    <>
      <div className="site-header-wrap">
        <header className="site-header">
          <Link to="/" className="logo" aria-label="BigMart home">
            <LogoMark className="logo__mark" />
            <span>
              Big<span className="logo__accent">Mart</span>
            </span>
          </Link>

          <SearchBar />

          <nav className="site-header__nav" aria-label="Account">
            <Link
              to="/cart"
              className="cart-link"
              aria-label={`Cart, ${cart.itemCount} ${cart.itemCount === 1 ? 'item' : 'items'}`}
            >
              <CartIcon className="cart-link__icon" />
              {/* key makes the badge "pop" each time the number changes */}
              {cart.itemCount > 0 && (
                <span key={cart.itemCount} className="cart-link__count" aria-hidden="true">
                  {cart.itemCount}
                </span>
              )}
            </Link>

            {/* While we are still checking the login, show nothing to avoid a flicker */}
            {!loading &&
              (user ? (
                <>
                  <span className="user-chip">
                    <span className="user-chip__avatar" aria-hidden="true">
                      {firstName.charAt(0).toUpperCase()}
                    </span>
                    <span className="user-chip__name">Hi, {firstName}</span>
                  </span>
                  <button type="button" className="btn btn--secondary" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="site-header__link">
                    Log in
                  </Link>
                  <Link to="/signup" className="btn btn--primary">
                    Sign up
                  </Link>
                </>
              ))}
          </nav>
        </header>
      </div>

      <main className="page">
        <Routes>
          <Route path="/" element={<ProductList />} />
          {/* ":id" is a URL param: it matches /products/1, /products/2, ... */}
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          {/* "*" matches any URL that no route above matched */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {/* Short pop-up message, e.g. "Smart Watch added to cart" */}
      {notice && (
        <div className={`toast toast--${notice.type}`} role="status">
          {notice.text}
        </div>
      )}
    </>
  )
}

export default App
