import './ProductCard.css'

// A grey, shimmering stand-in with the same shape as a ProductCard.
// Shown while the real products are loading, so the page doesn't jump
// when they arrive.
function ProductCardSkeleton() {
  return (
    <div className="product-card product-card--skeleton" aria-hidden="true">
      <div className="skeleton product-card__image" />
      <div className="product-card__body">
        <div className="skeleton" style={{ width: '35%', height: 12 }} />
        <div className="skeleton" style={{ width: '80%', height: 20 }} />
        <div className="skeleton" style={{ width: '55%', height: 14 }} />
        <div className="skeleton" style={{ width: '100%', height: 36 }} />
        <div className="skeleton" style={{ width: '40%', height: 24 }} />
      </div>
      <div className="product-card__actions">
        <div className="skeleton" style={{ height: 38, borderRadius: 999 }} />
        <div className="skeleton" style={{ height: 38, borderRadius: 999 }} />
      </div>
    </div>
  )
}

export default ProductCardSkeleton
