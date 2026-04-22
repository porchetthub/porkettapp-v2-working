import { useState } from 'react'

export function SellerPage({ seller, onBack }) {
  const [activeTab, setActiveTab] = useState('menu')
  const [selectedMenuItem, setSelectedMenuItem] = useState(null)
  const [cart, setCart] = useState([])
  const [selectedImage, setSelectedImage] = useState(0)

  const avgRating = seller.reviews.reduce((sum, r) => sum + r.rating, 0) / seller.reviews.length

  const addToCart = (item) => {
    setCart([...cart, item])
  }

  const getStarsBreakdown = () => {
    const breakdown = {5:0, 4:0, 3:0, 2:0, 1:0}
    seller.reviews.forEach(r => breakdown[r.rating]++)
    return breakdown
  }

  const starsBreakdown = getStarsBreakdown()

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
    <div className="seller-page">
      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <button onClick={onBack}>🏠 Home</button>
        <span>›</span>
        <span>{seller.province}</span>
        <span>›</span>
        <span>{seller.comune}</span>
        <span>›</span>
        <span>{seller.name}</span>
      </div>

      {/* AMAZON-STYLE TOP SECTION */}
      <div className="seller-top-section">
        {/* LEFT - IMAGES */}
        <div className="seller-images">
          <div className="main-image">
            <img src={seller.images[selectedImage]} alt={seller.name} />
          </div>
          <div className="thumbnail-row">
            {seller.images.map((img, i) => (
              <div 
                key={i} 
                className={`thumbnail ${selectedImage === i ? 'active' : ''}`}
                onClick={() => setSelectedImage(i)}
              >
                <img src={img} alt={`${seller.name} ${i+1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* CENTER - INFO */}
        <div className="seller-details">
          <div className="badges-row">
            {seller.badges.map((badge, i) => (
              <span key={i} className="detail-badge">{badge}</span>
            ))}
            <span className={`status-badge-large ${isOpenNow() ? 'open' : 'closed'}`}>
              {isOpenNow() ? '🟢 Aperto ora' : '🔴 Chiuso'}
            </span>
          </div>

          <h1>{seller.name}</h1>

          <div className="rating-section">
            <div className="big-stars">
              {'⭐'.repeat(Math.round(avgRating))}
              <span className="big-rating">{avgRating.toFixed(1)}</span>
            </div>
            <a href="#reviews" className="reviews-link">
              {seller.reviews.length} recensioni verificate
            </a>
            <span className="separator">|</span>
            <span className="answered-questions">100% Risposte</span>
          </div>

          <div className="price-display">
            <span className="price-label">Prezzi:</span>
            <span className="price-value">€{seller.priceRange.min.toFixed(2)} - €{seller.priceRange.max.toFixed(2)}</span>
          </div>

          <div className="quick-info">
            <p>📍 <strong>{seller.address}</strong></p>
            <p>📞 <a href={`tel:${seller.phone}`}>{seller.phone}</a></p>
            <p>📧 <a href={`mailto:${seller.email}`}>{seller.email}</a></p>
            <p>🏢 <strong>{seller.cameraCommercio}</strong> - REA: {seller.rea}</p>
            <p>📋 <strong>Bando:</strong> {seller.licenseType} ({seller.licenseNumber})</p>
            <p>✅ <strong>HACCP:</strong> {seller.hygieneCert}</p>
          </div>

          <div className="specialties-list">
            <strong>Specialità:</strong>
            {seller.specialties.map((spec, i) => (
              <span key={i} className="specialty-pill">{spec}</span>
            ))}
          </div>

          {/* SOCIAL LINKS */}
          <div className="social-section">
            <h4>Segui sui social:</h4>
            <div className="social-buttons">
              {seller.instagram && (
                <a href={`https://instagram.com/${seller.instagram.replace('@', '')}`} 
                   target="_blank" rel="noopener noreferrer" className="social-btn instagram">
                  📷 Instagram
                </a>
              )}
              {seller.facebook && (
                <a href={`https://facebook.com/search/top?q=${encodeURIComponent(seller.facebook)}`}
                   target="_blank" rel="noopener noreferrer" className="social-btn facebook">
                  👍 Facebook
                </a>
              )}
              {seller.website && (
                <a href={seller.website} target="_blank" rel="noopener noreferrer" className="social-btn website">
                  🌐 Sito Web
                </a>
              )}
              {seller.whatsapp && (
                <a href={`https://wa.me/${seller.whatsapp.replace(/\D/g, '')}`}
                   target="_blank" rel="noopener noreferrer" className="social-btn whatsapp">
                  💬 WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT - BUY BOX (Amazon style) */}
        <div className="buy-box">
          <div className="buy-box-inner">
            <div className="buy-price">
              <span className="currency">€</span>
              <span className="amount">{seller.priceRange.min.toFixed(2)}</span>
              <span className="unit">a porzione</span>
            </div>
            <div className="delivery-info">
              <p>🚚 <strong>Consegna disponibile</strong> in zona</p>
              <p>📍 <strong>Ritiro in loco</strong> - {seller.address}</p>
              <p>⏰ <strong>Orari:</strong> {seller.openingHours.mon}</p>
            </div>
            <div className="stock-status">
              <span className="in-stock">✅ Disponibile ora</span>
            </div>
            <div className="quantity-selector">
              <label>Quantità:</label>
              <select>
                <option>1 porzione</option>
                <option>2 porzioni</option>
                <option>3 porzioni</option>
                <option>4+ (chiama)</option>
              </select>
            </div>
            <button className="btn-add-cart" onClick={() => addToCart(seller)}>
              🛒 Aggiungi all'ordine
            </button>
            <button className="btn-buy-now" onClick={() => window.open(`tel:${seller.phone}`, '_self')}>
              ☎️ Chiama ora
            </button>
            <div className="secure-transaction">
              🔒 Transazione sicura - Ordine telefonico
            </div>
            <div className="seller-info-box">
              <p><strong>Venditore:</strong> {seller.name}</p>
              <p><strong>PIVA:</strong> {seller.piva}</p>
              <p><strong>REA:</strong> {seller.rea}</p>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs-section">
        <div className="tabs-header">
          <button className={activeTab === 'menu' ? 'active' : ''} onClick={() => setActiveTab('menu')}>
            📋 Menu ({seller.menu.length})
          </button>
          <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>
            ⭐ Recensioni ({seller.reviews.length})
          </button>
          <button className={activeTab === 'hours' ? 'active' : ''} onClick={() => setActiveTab('hours')}>
            🕐 Orari
          </button>
          <button className={activeTab === 'info' ? 'active' : ''} onClick={() => setActiveTab('info')}>
            ℹ️ Info Commerciali
          </button>
        </div>

        <div className="tabs-content">
          {/* MENU TAB */}
          {activeTab === 'menu' && (
            <div className="menu-tab">
              <h3>📋 Menu Completo</h3>
              <div className="menu-grid">
                {seller.menu.map(item => (
                  <div key={item.id} className={`menu-item ${item.bestseller ? 'bestseller' : ''}`}>
                    {item.bestseller && <div className="bestseller-badge">🔥 Bestseller</div>}
                    <h4>{item.name}</h4>
                    <p className="menu-description">{item.description}</p>
                    <div className="menu-price">€{item.price.toFixed(2)}</div>
                    <button className="btn-add" onClick={() => addToCart(item)}>
                      🛒 Aggiungi
                    </button>
                  </div>
                ))}
              </div>

              {/* UPSELLING SECTION - Amazon style */}
              <div className="upselling-section">
                <h3>🛍️ Spesso acquistati insieme</h3>
                <p className="upsell-subtitle">Clienti che hanno ordinato porchetta hanno anche aggiunto:</p>
                <div className="upsell-grid">
                  {seller.upselling.map(item => (
                    <div key={item.id} className="upsell-item">
                      <div className="upsell-icon">
                        {item.type === 'drink' && '🍷'}
                        {item.type === 'side' && '🍟'}
                        {item.type === 'sauce' && '🌶️'}
                        {item.type === 'dessert' && '🍰'}
                        {item.type === 'kit' && '📦'}
                      </div>
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                      <div className="upsell-price">+ €{item.price.toFixed(2)}</div>
                      <button className="btn-add-upsell" onClick={() => addToCart(item)}>
                        ➕ Aggiungi
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* KIT / BUNDLE SUGGESTIONS */}
              <div className="bundle-section">
                <h3>🎁 Kit Speciali</h3>
                <div className="bundle-grid">
                  {seller.upselling.filter(u => u.type === 'kit').map(kit => (
                    <div key={kit.id} className="bundle-card">
                      <div className="bundle-icon">📦</div>
                      <h4>{kit.name}</h4>
                      <p>{kit.description}</p>
                      <div className="bundle-price">€{kit.price.toFixed(2)}</div>
                      <div className="bundle-savings">💰 Risparmia rispetto all'acquisto singolo!</div>
                      <button className="btn-bundle" onClick={() => addToCart(kit)}>
                        🛒 Ordina Kit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="reviews-tab" id="reviews">
              <div className="reviews-summary">
                <div className="rating-big">
                  <span className="rating-number-big">{avgRating.toFixed(1)}</span>
                  <div className="stars-big">{'⭐'.repeat(Math.round(avgRating))}</div>
                  <span className="total-reviews">{seller.reviews.length} recensioni globali</span>
                </div>
                <div className="rating-breakdown">
                  {[5,4,3,2,1].map(stars => (
                    <div key={stars} className="rating-bar">
                      <span>{stars} stelle</span>
                      <div className="bar">
                        <div 
                          className="bar-fill" 
                          style={{width: `${(starsBreakdown[stars]/seller.reviews.length)*100}%`}}
                        ></div>
                      </div>
                      <span>{starsBreakdown[stars]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reviews-list">
                <h4>Recensioni dei clienti:</h4>
                {seller.reviews.map(review => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="reviewer-avatar">{review.user.charAt(0)}</div>
                      <div className="reviewer-info">
                        <span className="reviewer-name">{review.user}</span>
                        {review.verified && <span className="verified-badge">✓ Acquisto verificato</span>}
                      </div>
                    </div>
                    <div className="review-rating">{'⭐'.repeat(review.rating)}</div>
                    <h5 className="review-title">{review.rating >= 4 ? 'Ottima porchetta!' : 'Buona ma...'}</h5>
                    <p className="review-text">{review.text}</p>
                    <div className="review-meta">
                      <span>📅 {review.date}</span>
                      <span>📱 {review.source}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HOURS TAB */}
          {activeTab === 'hours' && (
            <div className="hours-tab">
              <h3>🕐 Orari di Apertura</h3>
              <div className="hours-table">
                {Object.entries(seller.openingHours).map(([day, hours]) => {
                  const dayNames = {
                    mon: 'Lunedì', tue: 'Martedì', wed: 'Mercoledì', 
                    thu: 'Giovedì', fri: 'Venerdì', sat: 'Sabato', sun: 'Domenica'
                  }
                  const isToday = new Date().getDay() === ['sun','mon','tue','wed','thu','fri','sat'].indexOf(day)
                  return (
                    <div key={day} className={`hours-row ${isToday ? 'today' : ''}`}>
                      <span className="day-name">{dayNames[day]}</span>
                      <span className="day-hours">{hours}</span>
                      {isToday && <span className="today-badge">OGGI</span>}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* INFO TAB */}
          {activeTab === 'info' && (
            <div className="info-tab">
              <h3>ℹ️ Informazioni Commerciali</h3>
              <div className="info-grid">
                <div className="info-card">
                  <h4>🏢 Dati Aziendali</h4>
                  <p><strong>Ragione Sociale:</strong> {seller.name}</p>
                  <p><strong>P.IVA:</strong> {seller.piva}</p>
                  <p><strong>REA:</strong> {seller.rea}</p>
                  <p><strong>CCIAA:</strong> {seller.cameraCommercio}</p>
                </div>
                <div className="info-card">
                  <h4>📋 Licenze e Permessi</h4>
                  <p><strong>Tipo:</strong> {seller.licenseType}</p>
                  <p><strong>Numero:</strong> {seller.licenseNumber}</p>
                  <p><strong>Scadenza:</strong> {seller.licenseExpiry}</p>
                  <p><strong>HACCP:</strong> {seller.hygieneCert}</p>
                </div>
                <div className="info-card">
                  <h4>📞 Contatti</h4>
                  <p><strong>Tel:</strong> {seller.phone}</p>
                  <p><strong>Email:</strong> {seller.email}</p>
                  <p><strong>WhatsApp:</strong> {seller.whatsapp}</p>
                  <p><strong>Indirizzo:</strong> {seller.address}</p>
                </div>
                <div className="info-card">
                  <h4>🌐 Presenza Web</h4>
                  <p><strong>Website:</strong> <a href={seller.website} target="_blank" rel="noopener noreferrer">{seller.website}</a></p>
                  <p><strong>Instagram:</strong> <a href={`https://instagram.com/${seller.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">{seller.instagram}</a></p>
                  <p><strong>Facebook:</strong> {seller.facebook}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RELATED SELLERS - Amazon style */}
      <div className="related-section">
        <h3>🐷 Venditori simili che potrebbero piacerti</h3>
        <div className="related-grid">
          {/* This would be populated with actual related sellers */}
          <div className="related-placeholder">
            <p>Altri camioncini di porchetta nella provincia di {seller.province}</p>
          </div>
        </div>
      </div>

      {/* CART SUMMARY */}
      {cart.length > 0 && (
        <div className="cart-floating">
          <div className="cart-content">
            <span>🛒 {cart.length} articoli nell'ordine</span>
            <span className="cart-total">
              Totale: €{cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
            </span>
            <button className="btn-checkout" onClick={() => window.open(`tel:${seller.phone}`, '_self')}>
              📞 Chiama per ordinare
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
