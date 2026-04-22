import { useState } from 'react'
import './App.css'
import { sellers, publicTenders, categories, provinces, aggregateStats } from './data/sellers'

function App() {
  const [view, setView] = useState('home')
  const [selectedSeller, setSelectedSeller] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedProvince, setSelectedProvince] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSellers = sellers.filter(seller => {
    const matchCategory = selectedCategory === 'all' || seller.category === selectedCategory
    const matchProvince = selectedProvince === 'all' || seller.province === selectedProvince
    const matchSearch = searchQuery === '' || 
      seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.comune.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchCategory && matchProvince && matchSearch
  })

  const handleSellerClick = (seller) => {
    setSelectedSeller(seller)
    setView('seller')
    window.scrollTo(0, 0)
  }

  const handleBack = () => {
    setView('home')
    setSelectedSeller(null)
  }

  const avgRating = (reviews) => {
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  }

  const isOpenNow = (hours) => {
    const now = new Date()
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
    const today = dayNames[now.getDay()]
    const todayHours = hours[today]
    if (!todayHours || todayHours === 'chiuso') return false
    const [open, close] = todayHours.split('-')
    const currentTime = now.getHours() * 60 + now.getMinutes()
    const openTime = parseInt(open.split(':')[0]) * 60 + parseInt(open.split(':')[1])
    const closeTime = parseInt(close.split(':')[0]) * 60 + parseInt(close.split(':')[1])
    return currentTime >= openTime && currentTime <= closeTime
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo" onClick={handleBack}>
            <span className="logo-icon">🐷</span>
            <div>
              <h1>PorkettApp</h1>
              <p className="tagline">Trova i camioncini della porchetta in Abruzzo</p>
            </div>
          </div>
          <nav className="nav">
            <button className={view === 'home' ? 'active' : ''} onClick={handleBack}>🏠 Home</button>
            <button className={view === 'seller' ? 'active' : ''} onClick={() => selectedSeller && setView('seller')}>🐷 Venditore</button>
          </nav>
        </div>
      </header>

      <main className="main">
        {view === 'home' && (
          <>
            <section className="hero">
              <div className="hero-content">
                <h2>🐷 La Porchetta d'Abruzzo a portata di click!</h2>
                <p>Scopri i migliori camioncini, leggi recensioni verificate, trova la tua porchetta preferita.</p>
                <div className="search-bar">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cerca per nome, comune o specialita..."
                    className="search-input"
                  />
                  {searchQuery && (
                    <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
                  )}
                </div>
              </div>
            </section>

            <div className="stats-bar">
              <div className="stat-item">
                <span className="stat-icon">🐷</span>
                <span className="stat-number">{aggregateStats.totalSellers}</span>
                <span className="stat-label">Camioncini</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">⭐</span>
                <span className="stat-number">{aggregateStats.averageRating}</span>
                <span className="stat-label">Media Recensioni</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">💬</span>
                <span className="stat-number">{aggregateStats.totalReviews}</span>
                <span className="stat-label">Recensioni</span>
              </div>
            </div>

            <section className="filters">
              <div className="filter-group">
                <label>Categoria:</label>
                <div className="filter-buttons">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      className={selectedCategory === cat.id ? 'active' : ''}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <label>Provincia:</label>
                <div className="filter-buttons">
                  {provinces.map(prov => (
                    <button
                      key={prov.id}
                      className={selectedProvince === prov.id ? 'active' : ''}
                      onClick={() => setSelectedProvince(prov.id)}
                    >
                      {prov.name}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="sellers-section">
              <h3>📍 Camioncini trovati: {filteredSellers.length}</h3>
              <div className="sellers-grid">
                {filteredSellers.map(seller => (
                  <div key={seller.id} className="seller-card" onClick={() => handleSellerClick(seller)}>
                    <div className="seller-image">
                      <img src={seller.images[0]} alt={seller.name} />
                      <div className={`status-badge ${isOpenNow(seller.openingHours) ? 'open' : 'closed'}`}>
                        {isOpenNow(seller.openingHours) ? '🟢 Aperto' : '🔴 Chiuso'}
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
                          {'⭐'.repeat(Math.round(avgRating(seller.reviews)))}
                          <span className="rating-number">{avgRating(seller.reviews).toFixed(1)}</span>
                        </div>
                        <span className="review-count">({seller.reviews.length} recensioni)</span>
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
                          <a href={`https://instagram.com/${seller.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>📷</a>
                        )}
                        {seller.facebook && (
                          <a href={`https://facebook.com/search/top?q=${encodeURIComponent(seller.facebook)}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>👍</a>
                        )}
                        {seller.whatsapp && (
                          <a href={`https://wa.me/${seller.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>💬</a>
                        )}
                      </div>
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
                ))}
              </div>
            </section>
          </>
        )}

        {view === 'seller' && selectedSeller && (
          <div className="seller-page">
            <div className="breadcrumb">
              <button onClick={handleBack}>🏠 Home</button>
              <span>›</span>
              <span>{selectedSeller.province}</span>
              <span>›</span>
              <span>{selectedSeller.comune}</span>
              <span>›</span>
              <span>{selectedSeller.name}</span>
            </div>

            <div className="seller-top-section">
              <div className="seller-images">
                <div className="main-image">
                  <img src={selectedSeller.images[0]} alt={selectedSeller.name} />
                </div>
                <div className="thumbnail-row">
                  {selectedSeller.images.map((img, i) => (
                    <div key={i} className="thumbnail">
                      <img src={img} alt={`${selectedSeller.name} ${i+1}`} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="seller-details">
                <div className="badges-row">
                  {selectedSeller.badges.map((badge, i) => (
                    <span key={i} className="detail-badge">{badge}</span>
                  ))}
                  <span className={`status-badge-large ${isOpenNow(selectedSeller.openingHours) ? 'open' : 'closed'}`}>
                    {isOpenNow(selectedSeller.openingHours) ? '🟢 Aperto ora' : '🔴 Chiuso'}
                  </span>
                </div>
                <h1>{selectedSeller.name}</h1>
                <div className="rating-section">
                  <div className="big-stars">
                    {'⭐'.repeat(Math.round(avgRating(selectedSeller.reviews)))}
                    <span className="big-rating">{avgRating(selectedSeller.reviews).toFixed(1)}</span>
                  </div>
                  <span>{selectedSeller.reviews.length} recensioni verificate</span>
                </div>
                <div className="price-display">
                  <span className="price-label">Prezzi:</span>
                  <span className="price-value">€{selectedSeller.priceRange.min.toFixed(2)} - €{selectedSeller.priceRange.max.toFixed(2)}</span>
                </div>
                <div className="quick-info">
                  <p>📍 <strong>{selectedSeller.address}</strong></p>
                  <p>📞 <a href={`tel:${selectedSeller.phone}`}>{selectedSeller.phone}</a></p>
                  <p>📧 <a href={`mailto:${selectedSeller.email}`}>{selectedSeller.email}</a></p>
                  <p>🏢 <strong>{selectedSeller.cameraCommercio}</strong> - REA: {selectedSeller.rea}</p>
                  <p>📋 <strong>Bando:</strong> {selectedSeller.licenseType} ({selectedSeller.licenseNumber})</p>
                  <p>✅ <strong>HACCP:</strong> {selectedSeller.hygieneCert}</p>
                </div>
                <div className="specialties-list">
                  <strong>Specialita:</strong>
                  {selectedSeller.specialties.map((spec, i) => (
                    <span key={i} className="specialty-pill">{spec}</span>
                  ))}
                </div>
                <div className="social-section">
                  <h4>Segui sui social:</h4>
                  <div className="social-buttons">
                    {selectedSeller.instagram && (
                      <a href={`https://instagram.com/${selectedSeller.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="social-btn instagram">📷 Instagram</a>
                    )}
                    {selectedSeller.facebook && (
                      <a href={`https://facebook.com/search/top?q=${encodeURIComponent(selectedSeller.facebook)}`} target="_blank" rel="noopener noreferrer" className="social-btn facebook">👍 Facebook</a>
                    )}
                    {selectedSeller.website && (
                      <a href={selectedSeller.website} target="_blank" rel="noopener noreferrer" className="social-btn website">🌐 Sito Web</a>
                    )}
                    {selectedSeller.whatsapp && (
                      <a href={`https://wa.me/${selectedSeller.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="social-btn whatsapp">💬 WhatsApp</a>
                    )}
                  </div>
                </div>
              </div>

              <div className="buy-box">
                <div className="buy-box-inner">
                  <div className="buy-price">
                    <span className="currency">€</span>
                    <span className="amount">{selectedSeller.priceRange.min.toFixed(2)}</span>
                    <span className="unit">a porzione</span>
                  </div>
                  <div className="delivery-info">
                    <p>🚚 <strong>Consegna disponibile</strong> in zona</p>
                    <p>📍 <strong>Ritiro in loco</strong> - {selectedSeller.address}</p>
                    <p>⏰ <strong>Orari:</strong> {selectedSeller.openingHours.mon}</p>
                  </div>
                  <div className="stock-status">
                    <span className="in-stock">✅ Disponibile ora</span>
                  </div>
                  <button className="btn-buy-now" onClick={() => window.open(`tel:${selectedSeller.phone}`, '_self')}>
                    ☎️ Chiama ora
                  </button>
                  <div className="secure-transaction">
                    🔒 Transazione sicura - Ordine telefonico
                  </div>
                  <div className="seller-info-box">
                    <p><strong>Venditore:</strong> {selectedSeller.name}</p>
                    <p><strong>PIVA:</strong> {selectedSeller.piva}</p>
                    <p><strong>REA:</strong> {selectedSeller.rea}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="tabs-section">
              <div className="tabs-header">
                <button>📋 Menu ({selectedSeller.menu.length})</button>
                <button>⭐ Recensioni ({selectedSeller.reviews.length})</button>
                <button>🕐 Orari</button>
                <button>ℹ️ Info Commerciali</button>
              </div>

              <div className="tabs-content">
                <div className="menu-tab">
                  <h3>📋 Menu Completo</h3>
                  <div className="menu-grid">
                    {selectedSeller.menu.map(item => (
                      <div key={item.id} className={`menu-item ${item.bestseller ? 'bestseller' : ''}`}>
                        {item.bestseller && <div className="bestseller-badge">🔥 Bestseller</div>}
                        <h4>{item.name}</h4>
                        <p className="menu-description">{item.description}</p>
                        <div className="menu-price">€{item.price.toFixed(2)}</div>
                        <button className="btn-add">🛒 Aggiungi</button>
                      </div>
                    ))}
                  </div>

                  <div className="upselling-section">
                    <h3>🛍️ Spesso acquistati insieme</h3>
                    <p className="upsell-subtitle">Clienti che hanno ordinato porchetta hanno anche aggiunto:</p>
                    <div className="upsell-grid">
                      {selectedSeller.upselling.map(item => (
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
                          <button className="btn-add-upsell">➕ Aggiungi</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bundle-section">
                    <h3>🎁 Kit Speciali</h3>
                    <div className="bundle-grid">
                      {selectedSeller.upselling.filter(u => u.type === 'kit').map(kit => (
                        <div key={kit.id} className="bundle-card">
                          <div className="bundle-icon">📦</div>
                          <h4>{kit.name}</h4>
                          <p>{kit.description}</p>
                          <div className="bundle-price">€{kit.price.toFixed(2)}</div>
                          <div className="bundle-savings">💰 Risparmia rispetto all'acquisto singolo!</div>
                          <button className="btn-bundle">🛒 Ordina Kit</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="reviews-tab">
                  <div className="reviews-summary">
                    <div className="rating-big">
                      <span className="rating-number-big">{avgRating(selectedSeller.reviews).toFixed(1)}</span>
                      <div className="stars-big">{'⭐'.repeat(Math.round(avgRating(selectedSeller.reviews)))}</div>
                      <span className="total-reviews">{selectedSeller.reviews.length} recensioni globali</span>
                    </div>
                  </div>
                  <div className="reviews-list">
                    <h4>Recensioni dei clienti:</h4>
                    {selectedSeller.reviews.map(review => (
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

                <div className="hours-tab">
                  <h3>🕐 Orari di Apertura</h3>
                  <div className="hours-table">
                    {Object.entries(selectedSeller.openingHours).map(([day, hours]) => {
                      const dayNames = {
                        mon: 'Lunedi', tue: 'Martedi', wed: 'Mercoledi',
                        thu: 'Giovedi', fri: 'Venerdi', sat: 'Sabato', sun: 'Domenica'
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

                <div className="info-tab">
                  <h3>ℹ️ Informazioni Commerciali</h3>
                  <div className="info-grid">
                    <div className="info-card">
                      <h4>🏢 Dati Aziendali</h4>
                      <p><strong>Ragione Sociale:</strong> {selectedSeller.name}</p>
                      <p><strong>P.IVA:</strong> {selectedSeller.piva}</p>
                      <p><strong>REA:</strong> {selectedSeller.rea}</p>
                      <p><strong>CCIAA:</strong> {selectedSeller.cameraCommercio}</p>
                    </div>
                    <div className="info-card">
                      <h4>📋 Licenze e Permessi</h4>
                      <p><strong>Tipo:</strong> {selectedSeller.licenseType}</p>
                      <p><strong>Numero:</strong> {selectedSeller.licenseNumber}</p>
                      <p><strong>Scadenza:</strong> {selectedSeller.licenseExpiry}</p>
                      <p><strong>HACCP:</strong> {selectedSeller.hygieneCert}</p>
                    </div>
                    <div className="info-card">
                      <h4>📞 Contatti</h4>
                      <p><strong>Tel:</strong> {selectedSeller.phone}</p>
                      <p><strong>Email:</strong> {selectedSeller.email}</p>
                      <p><strong>WhatsApp:</strong> {selectedSeller.whatsapp}</p>
                      <p><strong>Indirizzo:</strong> {selectedSeller.address}</p>
                    </div>
                    <div className="info-card">
                      <h4>🌐 Presenza Web</h4>
                      <p><strong>Website:</strong> <a href={selectedSeller.website} target="_blank" rel="noopener noreferrer">{selectedSeller.website}</a></p>
                      <p><strong>Instagram:</strong> <a href={`https://instagram.com/${selectedSeller.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">{selectedSeller.instagram}</a></p>
                      <p><strong>Facebook:</strong> {selectedSeller.facebook}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>🐷 PorkettApp - Trova i camioncini della porchetta in Abruzzo</p>
          <p>Dati aggregati da: Google Maps, Yelp, TripAdvisor, Instagram, Facebook, Camere di Commercio</p>
          <p>© 2025 PorkettApp - Non affiliato con i venditori elencati</p>
        </div>
      </footer>
    </div>
  )
}

export default App
