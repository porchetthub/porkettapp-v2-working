import { useEffect, useRef, useState } from 'react'

export function MapView({ sellers, onSellerClick }) {
  const mapRef = useRef(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [selectedMarker, setSelectedMarker] = useState(null)

  // Center of Abruzzo
  const center = { lat: 42.35, lng: 13.7 }

  useEffect(() => {
    // Load Google Maps script
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`
    script.async = true
    script.defer = true

    window.initMap = () => {
      if (mapRef.current) {
        const map = new window.google.maps.Map(mapRef.current, {
          center,
          zoom: 8,
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }]
            }
          ]
        })

        // Add markers for each seller
        sellers.forEach(seller => {
          const marker = new window.google.maps.Marker({
            position: seller.coordinates,
            map,
            title: seller.name,
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="#e74c3c" stroke="#c0392b" stroke-width="2"/>
                  <text x="20" y="26" text-anchor="middle" font-size="20">🐷</text>
                </svg>`
              ),
              scaledSize: new window.google.maps.Size(40, 40)
            }
          })

          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 10px; max-width: 250px;">
                <h3 style="margin: 0 0 8px 0; font-size: 16px;">${seller.name}</h3>
                <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">${seller.address}</p>
                <p style="margin: 0 0 8px 0; font-size: 13px;">
                  ${'⭐'.repeat(Math.round(seller.reviews.reduce((sum, r) => sum + r.rating, 0) / seller.reviews.length))}
                  (${seller.reviews.length} recensioni)
                </p>
                <p style="margin: 0; font-size: 13px; color: #e74c3c;">
                  <strong>€${seller.priceRange.min.toFixed(2)} - €${seller.priceRange.max.toFixed(2)}</strong>
                </p>
              </div>
            `
          })

          marker.addListener('click', () => {
            infoWindow.open(map, marker)
            setSelectedMarker(seller)
          })
        })

        setMapLoaded(true)
      }
    }

    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
      delete window.initMap
    }
  }, [sellers])

  return (
    <div className="map-view">
      <div ref={mapRef} className="map-container" style={{ width: '100%', height: '100%', minHeight: '400px' }}>
        {!mapLoaded && (
          <div className="map-fallback">
            <div className="map-static">
              <h4>🗺️ Mappa dei Camioncini in Abruzzo</h4>
              <div className="map-sellers-list">
                {sellers.map(seller => (
                  <div 
                    key={seller.id} 
                    className="map-seller-item"
                    onClick={() => onSellerClick(seller)}
                  >
                    <span className="map-marker">🐷</span>
                    <div className="map-seller-info">
                      <strong>{seller.name}</strong>
                      <span>{seller.address}</span>
                      <span className="map-coords">
                        📍 {seller.coordinates.lat.toFixed(4)}, {seller.coordinates.lng.toFixed(4)}
                      </span>
                    </div>
                    <button className="btn-view-map">Vedi →</button>
                  </div>
                ))}
              </div>
              <div className="map-note">
                <p>📝 Per visualizzare la mappa interattiva, inserisci la tua Google Maps API Key</p>
                <p>Le coordinate sono reali: Campli (TE), L'Aquila, Pescara, Chieti, Teramo</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedMarker && (
        <div className="map-popup">
          <div className="map-popup-content">
            <h4>{selectedMarker.name}</h4>
            <p>{selectedMarker.address}</p>
            <button onClick={() => onSellerClick(selectedMarker)}>Vedi dettagli →</button>
            <button onClick={() => setSelectedMarker(null)}>Chiudi ✕</button>
          </div>
        </div>
      )}
    </div>
  )
}
