// Extra display details for each product, matched by product id.
//
// The database only stores id, name, price, description and image. Rather than
// change the backend, the "nice to have" details live here in the frontend.
//
// NOTE: the ratings, review counts and some specifications are SAMPLE values
// written for the demo. They are not real customer reviews. Replace them with
// real data (or move them into the Product model) before a real launch.

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'home', label: 'Home' },
]

const extrasById = {
  1: {
    category: 'electronics',
    badge: 'Best Seller',
    rating: 4.8,
    reviews: 126,
    specs: [
      ['Type', 'Over-ear, wireless'],
      ['Connectivity', 'Bluetooth'],
      ['Battery life', 'Up to 30 hours'],
      ['Warranty', '1 year'],
    ],
  },
  2: {
    category: 'accessories',
    badge: 'New Arrival',
    rating: 4.6,
    reviews: 89,
    specs: [
      ['Tracks', 'Steps, heart rate and sleep'],
      ['Water resistant', 'Yes'],
      ['Strap', 'Adjustable'],
      ['Warranty', '1 year'],
    ],
  },
  3: {
    category: 'accessories',
    badge: null,
    rating: 4.5,
    reviews: 64,
    specs: [
      ['Fits laptops up to', '15.6 inch'],
      ['Compartments', '3'],
      ['Straps', 'Padded'],
      ['Warranty', '6 months'],
    ],
  },
  4: {
    category: 'electronics',
    badge: 'Special Offer',
    rating: 4.7,
    reviews: 102,
    specs: [
      ['Layout', 'Compact'],
      ['Switches', 'Tactile'],
      ['Backlight', 'White'],
      ['Warranty', '1 year'],
    ],
  },
  5: {
    category: 'home',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 210,
    specs: [
      ['Capacity', '750 ml'],
      ['Keeps cold', 'Up to 24 hours'],
      ['Keeps hot', 'Up to 12 hours'],
      ['Material', 'Stainless steel'],
    ],
  },
  6: {
    category: 'lifestyle',
    badge: 'New Arrival',
    rating: 4.4,
    reviews: 58,
    specs: [
      ['Best for', 'Daily runs'],
      ['Sole', 'Cushioned'],
      ['Weight', 'Lightweight'],
      ['Closure', 'Lace-up'],
    ],
  },
  7: {
    category: 'electronics',
    badge: null,
    rating: 4.6,
    reviews: 77,
    specs: [
      ['Type', 'Portable speaker'],
      ['Connectivity', 'Bluetooth'],
      ['Playtime', 'Up to 12 hours'],
      ['Sound', 'Deep bass'],
    ],
  },
  8: {
    category: 'home',
    badge: 'Special Offer',
    rating: 4.3,
    reviews: 41,
    specs: [
      ['Light', 'LED'],
      ['Brightness', '3 levels'],
      ['Neck', 'Flexible'],
      ['Warranty', '6 months'],
    ],
  },
}

// Used for any product that is not in the list above (e.g. one added later)
const DEFAULT_EXTRAS = { category: 'other', badge: null, rating: null, reviews: 0, specs: [] }

export function getExtras(productId) {
  return extrasById[productId] || DEFAULT_EXTRAS
}

export function getCategoryLabel(categoryId) {
  const match = CATEGORIES.find((category) => category.id === categoryId)
  return match ? match.label : 'More'
}

// 'Best Seller' -> 'badge--best-seller' (the CSS class that colours the badge)
export function getBadgeClass(badge) {
  return `badge badge--${badge.toLowerCase().replace(/\s+/g, '-')}`
}
