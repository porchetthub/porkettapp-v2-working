import { useState } from 'react'

export function SellerCard({ seller, onClick }) {
  const [imageError, setImageError] = useState(false)

  const avgRating = seller.reviews.reduce((sum, r) => sum + r.rating, 0) / seller.reviews.length
  const reviewCount = seller.reviews.length

  const isOpenNow = () => {
    const now = new Date()
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
    const today = dayNames[now.getDay()]
    const hours = seller.openingHours[today]
    if (!hours || hours === 'chiuso') return false
    const [open, close] = hours.split('-')
    const currentTime = now.getHours() * 60 + now.getMinutes()
    const openTime = parseInt(open.split(':')[0]) * 60 + parseInt(open.split(':')[1])
    const closeTime = parseInt(close.split(':')[0]) * 60 + parseInt(close.split(':')[1])
    return currentTime >= openTime && currentTime <= closeTime
  }

  return (
    <div className="seller-card" onClick={onClick}>
      <div className="seller-image">
        {!imageError ? (
          <img 
            src={seller.images[0]} 
            alt={seller.name}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="image-placeholder">🐷</div>
        )}
        <div className={`status-badge ${isOpenNow() ? 'open' : 'closed'}`}>
          {isOpenNow() ? '🟢 Aperto' : '🔴 Chiuso'}
        </div>
        <div className="badges">
          {seller.badges.map((badge, i) => (
            <span key={i} className="badge">{badge}</span>
          ))}
        </div>
      </div>

      <div className="seller-info">
        <h3>{seller.name}</h3>
        <p className="seller-address">📍 {seller.address}</p>

        <div className="rating-row">
          <div className="stars">
            {'⭐'.repeat(Math.round(avgRating))}
            <span className="rating-number">{avgRating.toFixed(1)}</span>
          </div>
          <span className="review-count">({reviewCount} recensioni)</span>
        </div>

        <div className="specialties">
          {seller.specialties.slice(0, 2).map((spec, i) => (
            <span key={i} className="specialty-tag">{spec}</span>
          ))}
        </div>

        <div className="price-range">
          💶 {seller.priceRange.min.toFixed(2)}€ - {seller.priceRange.max.toFixed(2)}€
        </div>

        <div className="social-links">
          {seller.instagram && (
            <a href={`https://instagram.com/${seller.instagram.replace('@', '')}`} 
               target="_blank" 
               rel="noopener noreferrer"
               onClick={e => e.stopPropagation()}>
              📷
            </a>
          )}
          {seller.facebook && (
            <a href={`https://facebook.com/search/top?q=${encodeURIComponent(seller.facebook)}`}
               target="_blank"
               rel="noopener noreferrer"
               onClick={e => e.stopPropagation()}>
              👍
            </a>
          )}
          {seller.whatsapp && (
            <a href={`https://wa.me/${seller.whatsapp.replace(/\D/g, '')}`}
               target="_blank"
               rel="noopener noreferrer"
               onClick={e => e.stopPropagation()}>
              💬
            </a>
          )}
        </div>

        {/* RECENSIONI VISIBILI SUBITO */}
        <div className="reviews-preview">
          <h4>💬 Recensioni recenti:</h4>
          {seller.reviews.slice(0, 2).map(review => (
            <div key={review.id} className="review-item">
              <div className="review-header">
                <span className="reviewer">{review.user}</span>
                <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                {review.verified && <span className="verified">✓ Verificata</span>}
              </div>
              <p className="review-text">"{review.text}"</p>
              <span className="review-source">📱 {review.source}</span>
            </div>
          ))}
        </div>

        <button className="btn-view">Vedi pagina venditore →</button>
      </div>
    </div>
  )
}
