import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { getProducts } from '../services/api'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import ProductCardSkeleton from '../components/ProductCardSkeleton'
import { useAddToCart } from '../context/cartContext'
import { CATEGORIES, getCategoryLabel, getExtras } from '../data/productExtras'
import './ProductList.css'

const SKELETON_CARDS = [1, 2, 3, 4, 5, 6, 7, 8]

// The home page: a welcome banner, then all products in a grid
// that can be searched and filtered by category.
function ProductList() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'success'
  const [attempt, setAttempt] = useState(0) // changing this re-runs the fetch

  // The search text and chosen category live in the URL: /?q=lamp&category=home
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const productsRef = useRef(null)

  const searchText = (params.get('q') || '').trim()
  const categoryParam = params.get('category')
  const category = CATEGORIES.some((item) => item.id === categoryParam) ? categoryParam : 'all'
  const isSearching = searchText !== ''

  // Runs once when the page loads, and again whenever "attempt" changes
  useEffect(() => {
    let ignore = false // prevents updating state if the component has gone away

    getProducts()
      .then((data) => {
        if (ignore) return
        setProducts(data)
        setStatus('success')
      })
      .catch((error) => {
        if (ignore) return
        console.error('Could not load products:', error.message)
        setStatus('error')
      })

    return () => {
      ignore = true
    }
  }, [attempt])

  // Footer links such as "Electronics" ask us to scroll down to the products
  useEffect(() => {
    if (location.state?.scrollToProducts) {
      productsRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.key, location.state])

  function handleRetry() {
    setStatus('loading')
    setAttempt(attempt + 1)
  }

  function scrollToProducts() {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  function chooseCategory(id) {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setParams({}, { replace: true })
  }

  // Adds the product to the cart (or sends guests to the login page)
  const handleAddToCart = useAddToCart()

  // Attach the display extras (category, badge, rating) to each product,
  // then keep only the ones that match the category and the search text.
  const visibleProducts = products
    .map((product) => ({ ...product, ...getExtras(product.id) }))
    .filter((product) => category === 'all' || product.category === category)
    .filter((product) => {
      if (!isSearching) return true
      const haystack = `${product.name} ${product.description} ${getCategoryLabel(product.category)}`
      return haystack.toLowerCase().includes(searchText.toLowerCase())
    })

  return (
    <>
      {/* While searching, the banner steps aside so results are right at the top */}
      {!isSearching && (
        <Hero
          onExplore={scrollToProducts}
          onPickCategory={(id) => {
            chooseCategory(id)
            scrollToProducts()
          }}
        />
      )}

      <section className="catalog" ref={productsRef}>
        <div className="catalog__header">
          <div>
            <h2 className="catalog__title">
              {isSearching ? `Results for “${searchText}”` : 'Our Latest Collection'}
            </h2>
            <p className="catalog__subtitle">
              {status === 'success'
                ? `${visibleProducts.length} ${visibleProducts.length === 1 ? 'product' : 'products'}`
                : 'Handpicked for you'}
            </p>
          </div>

          <div className="filters" role="group" aria-label="Filter by category">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filters__button ${category === item.id ? 'filters__button--active' : ''}`}
                aria-pressed={category === item.id}
                onClick={() => chooseCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {status === 'loading' && (
          <div className="product-grid" role="status" aria-label="Loading products">
            {SKELETON_CARDS.map((number) => (
              <ProductCardSkeleton key={number} />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="page__message page__message--error" role="alert">
            <p>We couldn’t load the products. Check that the backend is running, then try again.</p>
            <button type="button" className="btn btn--primary" onClick={handleRetry}>
              Try again
            </button>
          </div>
        )}

        {status === 'success' && products.length === 0 && (
          <p className="page__message">No products yet. Please check back soon.</p>
        )}

        {status === 'success' && products.length > 0 && visibleProducts.length === 0 && (
          <div className="page__message">
            <span className="page__message-icon" aria-hidden="true">
              🔍
            </span>
            <p className="page__message-title">Nothing matches that yet</p>
            <p>Try a different word, or look through everything we have.</p>
            <button type="button" className="btn btn--primary" onClick={clearFilters}>
              Show all products
            </button>
          </div>
        )}

        {status === 'success' && visibleProducts.length > 0 && (
          // key restarts the fade-in whenever the filter changes
          <div className="product-grid" key={`${category}-${isSearching}`}>
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

export default ProductList
