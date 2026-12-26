import './Hero.css'

// The quick category buttons in the banner. "category" is the filter each one switches on.
const QUICK_CATEGORIES = [
  { category: 'electronics', label: 'Electronics', icon: '🎧' },
  { category: 'lifestyle', label: 'Lifestyle', icon: '👟' },
  { category: 'home', label: 'Home & Living', icon: '💡' },
  { category: 'accessories', label: 'Accessories', icon: '🎒' },
]

const TRUST_BADGES = [
  { icon: '🚚', title: 'Free & Fast Delivery', text: 'On orders over ₹999' },
  { icon: '🔒', title: 'Secure Checkout', text: '100% encrypted orders' },
  { icon: '🔁', title: 'Easy 7-Day Returns', text: 'No questions asked' },
  { icon: '💬', title: '24/7 Friendly Support', text: 'We are here to help' },
]

// Photos shown in the banner (the same free Unsplash photos used for the products)
const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=420&h=420&q=80`
const HERO_PHOTOS = [
  { src: photo('1505740420928-5e560c06d30e'), alt: 'Wireless headphones' },
  { src: photo('1542291026-7eec264c27ff'), alt: 'Running shoes' },
  { src: photo('1507473885765-e6ed057f782c'), alt: 'Desk lamp' },
]

// The welcome banner at the top of the home page, with the trust badges under it.
// Props:
//   onExplore         -> runs when "Explore Latest Collection" is clicked
//   onPickCategory(id) -> runs when a category button is clicked
function Hero({ onExplore, onPickCategory }) {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">✨ Welcome to BigMart</p>
          <h1 className="hero__title">
            Find Comfort in <span className="hero__highlight">Every Purchase</span>
          </h1>
          <p className="hero__text">
            Handpicked gadgets, everyday essentials and cosy home finds. Everything you love,
            right at your doorstep.
          </p>

          <button type="button" className="btn btn--accent btn--large" onClick={onExplore}>
            Explore Latest Collection →
          </button>

          <div className="hero__chips" aria-label="Shop by category">
            {QUICK_CATEGORIES.map((item) => (
              <button
                key={item.category}
                type="button"
                className="hero__chip"
                onClick={() => onPickCategory(item.category)}
              >
                <span aria-hidden="true">{item.icon}</span> {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Decorative photo collage (hidden on small screens) */}
        <div className="hero__art">
          {HERO_PHOTOS.map((item, index) => (
            <img
              key={item.src}
              className={`hero__photo hero__photo--${index + 1}`}
              src={item.src}
              alt={item.alt}
            />
          ))}
          <span className="hero__tag hero__tag--1">🚚 Free delivery over ₹999</span>
          <span className="hero__tag hero__tag--2">🔁 7-day returns</span>
        </div>
      </section>

      <ul className="trust">
        {TRUST_BADGES.map((badge) => (
          <li key={badge.title} className="trust__item">
            <span className="trust__icon" aria-hidden="true">
              {badge.icon}
            </span>
            <span>
              <strong className="trust__title">{badge.title}</strong>
              <span className="trust__text">{badge.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Hero
