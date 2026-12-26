// Shows a star rating such as ★★★★★ 4.8 (126 reviews).
// The stars are one piece of text, coloured amber up to the rating.
function RatingStars({ rating, reviews }) {
  if (!rating) return null // products without a rating show nothing

  return (
    <div
      className="rating"
      role="img"
      aria-label={`Rated ${rating} out of 5, based on ${reviews} reviews`}
    >
      <span className="rating__stars" style={{ '--fill': `${(rating / 5) * 100}%` }}>
        ★★★★★
      </span>
      <span className="rating__value">{rating.toFixed(1)}</span>
      <span>({reviews} reviews)</span>
    </div>
  )
}

export default RatingStars
