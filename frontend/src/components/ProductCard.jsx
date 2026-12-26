import { Link } from 'react-router-dom'
import AddToCartButton from './AddToCartButton'
import RatingStars from './RatingStars'
import { getBadgeClass, getCategoryLabel } from '../data/productExtras'
import './ProductCard.css'

// A reusable card that displays ONE product.
// It receives everything it needs through props:
//   product      -> the product object (id, name, price, image, ... plus
//                   the display extras: category, badge, rating, reviews)
//   onAddToCart  -> function to run when "Add to Cart" is clicked
//   index        -> position in the grid, used to stagger the fade-in
function ProductCard({ product, onAddToCart, index = 0 }) {
  const detailsUrl = `/products/${product.id}`

  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}>
      <Link to={detailsUrl} className="product-card__media" tabIndex={-1} aria-hidden="true">
        <img className="product-card__image" src={product.image} alt="" loading="lazy" />
        {product.badge && (
          <span className={`${getBadgeClass(product.badge)} product-card__badge`}>
            {product.badge}
          </span>
        )}
      </Link>

      <div className="product-card__body">
        <p className="product-card__category">{getCategoryLabel(product.category)}</p>
        <h2 className="product-card__name">
          <Link to={detailsUrl}>{product.name}</Link>
        </h2>
        <RatingStars rating={product.rating} reviews={product.reviews} />
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">₹{product.price.toLocaleString('en-IN')}</p>
      </div>

      <div className="product-card__actions">
        {/* Link changes the URL to /products/1, /products/2, ... without reloading the page */}
        <Link to={detailsUrl} className="btn btn--secondary">
          View Details
        </Link>
        <AddToCartButton product={product} onAdd={onAddToCart} />
      </div>
    </article>
  )
}

export default ProductCard
