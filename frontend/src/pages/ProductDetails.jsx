import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../services/api'
import { useAddToCart } from '../context/cartContext'
import AddToCartButton from '../components/AddToCartButton'
import RatingStars from '../components/RatingStars'
import { getBadgeClass, getCategoryLabel, getExtras } from '../data/productExtras'
import './ProductDetails.css'

// The page for ONE product, shown at /products/:id
function ProductDetails() {
  // useParams reads the ":id" part of the URL.
  // On /products/3 it gives us { id: '3' } (always a string).
  const { id } = useParams()

  // We remember which id the result belongs to, so that if the URL
  // changes to another product we show "Loading" instead of the old one.
  const [result, setResult] = useState(null) // { id, status, product }
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    getProductById(id)
      .then((product) => {
        if (ignore) return
        setResult({ id, status: 'success', product })
      })
      .catch((error) => {
        if (ignore) return
        // 404 = no product with this id, 400 = the id is not valid
        const code = error.response?.status
        const status = code === 404 || code === 400 ? 'notfound' : 'error'
        setResult({ id, status })
      })

    return () => {
      ignore = true
    }
  }, [id, attempt])

  const status = result && result.id === id ? result.status : 'loading'
  const product = status === 'success' ? result.product : null
  // Display extras kept in the frontend: category, badge, rating, specifications
  const extras = product ? getExtras(product.id) : null

  function handleRetry() {
    setResult(null)
    setAttempt(attempt + 1)
  }

  // Adds the product to the cart (or sends guests to the login page)
  const addToCart = useAddToCart()

  return (
    <>
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      {status === 'loading' && (
        <div className="product-details" role="status" aria-label="Loading product">
          <div className="skeleton product-details__image" />
          <div className="product-details__info">
            <div className="skeleton" style={{ width: '30%', height: 14 }} />
            <div className="skeleton" style={{ width: '75%', height: 34 }} />
            <div className="skeleton" style={{ width: '45%', height: 16 }} />
            <div className="skeleton" style={{ width: '35%', height: 38 }} />
            <div className="skeleton" style={{ width: '100%', height: 70 }} />
            <div className="skeleton" style={{ width: 220, maxWidth: '100%', height: 48, borderRadius: 999 }} />
          </div>
        </div>
      )}

      {status === 'notfound' && (
        <div className="page__message" role="alert">
          <span className="page__message-icon" aria-hidden="true">
            🧐
          </span>
          <p className="page__message-title">We couldn’t find that product</p>
          <p>It may have been moved or is no longer available.</p>
          <Link to="/" className="btn btn--primary">
            Browse all products
          </Link>
        </div>
      )}

      {status === 'error' && (
        <div className="page__message page__message--error" role="alert">
          <p>We couldn’t load this product. Check that the backend is running, then try again.</p>
          <button type="button" className="btn btn--primary" onClick={handleRetry}>
            Try again
          </button>
        </div>
      )}

      {status === 'success' && (
        <article className="product-details product-details--loaded">
          <div className="product-details__media">
            <img className="product-details__image" src={product.image} alt={product.name} />
            {extras.badge && (
              <span className={`${getBadgeClass(extras.badge)} product-details__badge`}>
                {extras.badge}
              </span>
            )}
          </div>

          <div className="product-details__info">
            <p className="product-details__category">{getCategoryLabel(extras.category)}</p>
            <h1 className="product-details__name">{product.name}</h1>
            <RatingStars rating={extras.rating} reviews={extras.reviews} />

            <p className="product-details__price">
              ₹{product.price.toLocaleString('en-IN')}
              <span className="product-details__tax">Inclusive of all taxes</span>
            </p>

            <p className="product-details__stock">
              <span className="product-details__stock-dot" aria-hidden="true" />
              In stock, ready to ship
            </p>

            <p className="product-details__description">{product.description}</p>

            <AddToCartButton
              product={product}
              onAdd={addToCart}
              className="btn--large product-details__button"
            />

            <ul className="product-details__perks">
              <li>🚚 Free delivery on orders over ₹999</li>
              <li>🔁 Easy 7-day returns</li>
              <li>🔒 Secure checkout</li>
            </ul>

            {extras.specs.length > 0 && (
              <section className="specs">
                <h2 className="specs__title">Specifications</h2>
                <dl className="specs__list">
                  {extras.specs.map(([label, value]) => (
                    <div key={label} className="specs__row">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </article>
      )}
    </>
  )
}

export default ProductDetails
