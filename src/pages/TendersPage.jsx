export function TendersPage({ tenders, onBack }) {
  const openTenders = tenders.filter(t => t.status === 'aperto')
  const closedTenders = tenders.filter(t => t.status === 'chiuso')

  return (
    <div className="tenders-page">
      <div className="breadcrumb">
        <button onClick={onBack}>🏠 Home</button>
        <span>›</span>
        <span>Bandi e Aree Pubbliche</span>
      </div>

      <div className="tenders-header">
        <h2>📋 Bandi per Aree Pubbliche - Camioncini Fast Food</h2>
        <p>Informazioni sui bandi comunali per l'assegnazione di aree pubbliche per food truck e camioncini di porchetta in Abruzzo.</p>
        <div className="tenders-stats">
          <div className="tender-stat open">
            <span className="stat-count">{openTenders.length}</span>
            <span className="stat-label">Bandi Aperti</span>
          </div>
          <div className="tender-stat closed">
            <span className="stat-count">{closedTenders.length}</span>
            <span className="stat-label">Bandi Chiusi</span>
          </div>
        </div>
      </div>

      <div className="tenders-section">
        <h3>🟢 Bandi Aperti</h3>
        {openTenders.length === 0 ? (
          <p className="no-tenders">Nessun bando aperto al momento.</p>
        ) : (
          <div className="tenders-list">
            {openTenders.map(tender => (
              <div key={tender.id} className="tender-card open">
                <div className="tender-status">
                  <span className="status-badge-tender open">APERTO</span>
                </div>
                <h4>{tender.title}</h4>
                <div className="tender-info">
                  <p><strong>📍 Comune:</strong> {tender.comune} ({tender.province})</p>
                  <p><strong>📅 Pubblicazione:</strong> {tender.publicationDate}</p>
                  <p><strong>⏰ Scadenza:</strong> {tender.expiryDate}</p>
                  <p><strong>📊 Posti disponibili:</strong> {tender.availableSpots - tender.assignedSpots} su {tender.availableSpots}</p>
                  <p><strong>💶 Canone annuo:</strong> €{tender.fees.annualFee}</p>
                  <p><strong>💶 Cauzione:</strong> €{tender.fees.deposit}</p>
                </div>
                <div className="tender-locations">
                  <strong>📍 Aree assegnabili:</strong>
                  <ul>
                    {tender.locations.map((loc, i) => (
                      <li key={i}>{loc}</li>
                    ))}
                  </ul>
                </div>
                <div className="tender-requirements">
                  <strong>📋 Requisiti:</strong>
                  <ul>
                    {tender.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
                <div className="tender-actions">
                  <a href={tender.documentUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    📄 Scarica Bando
                  </a>
                  <a href={`https://www.google.com/search?q=bando+area+pubblica+${tender.comune}+food+truck+2024`} 
                     target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    🔍 Cerca Online
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="tenders-section">
        <h3>🔴 Bandi Chiusi (Riferimento)</h3>
        <div className="tenders-list">
          {closedTenders.map(tender => (
            <div key={tender.id} className="tender-card closed">
              <div className="tender-status">
                <span className="status-badge-tender closed">CHIUSO</span>
              </div>
              <h4>{tender.title}</h4>
              <div className="tender-info">
                <p><strong>📍 Comune:</strong> {tender.comune} ({tender.province})</p>
                <p><strong>📅 Pubblicazione:</strong> {tender.publicationDate}</p>
                <p><strong>⏰ Scadenza:</strong> {tender.expiryDate}</p>
                <p><strong>📊 Posti assegnati:</strong> {tender.assignedSpots} su {tender.availableSpots}</p>
                <p><strong>💶 Canone annuo:</strong> €{tender.fees.annualFee}</p>
              </div>
              <div className="tender-note">
                <p>ℹ️ Bando chiuso. Contatta il Comune per informazioni sui prossimi bandi.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tenders-info">
        <h3>ℹ️ Informazioni Utili per i Venditori</h3>
        <div className="info-cards">
          <div className="info-card-tender">
            <h4>🏢 Camera di Commercio</h4>
            <p>Per operare è necessaria l'iscrizione alla REA (Registro delle Imprese) presso la CCIAA della provincia di competenza.</p>
            <ul>
              <li>CCIAA L'Aquila: <a href="https://www.aq.camcom.it" target="_blank" rel="noopener noreferrer">aq.camcom.it</a></li>
              <li>CCIAA Pescara-Chieti: <a href="https://www.pe.camcom.it" target="_blank" rel="noopener noreferrer">pe.camcom.it</a></li>
              <li>CCIAA Teramo: <a href="https://www.te.camcom.it" target="_blank" rel="noopener noreferrer">te.camcom.it</a></li>
            </ul>
          </div>
          <div className="info-card-tender">
            <h4>📋 HACCP e Sicurezza</h4>
            <p>Obbligatorio il certificato HACCP per la manipolazione degli alimenti, rilasciato dalla Regione Abruzzo.</p>
            <p>È inoltre necessario il patentino per la somministrazione di alimenti e bevande.</p>
          </div>
          <div className="info-card-tender">
            <h4>🚚 Requisiti Veicolo</h4>
            <p>Il camioncino/food truck deve essere conforme alle normative sanitarie e di sicurezza.</p>
            <p>Richiesta dichiarazione di conformità del veicolo e permesso per occupazione suolo pubblico (POS).</p>
          </div>
          <div className="info-card-tender">
            <h4>🌐 Digital Presence</h4>
            <p>Consigliato avere:</p>
            <ul>
              <li>📷 Profilo Instagram attivo</li>
              <li>👍 Pagina Facebook business</li>
              <li>🌐 Sito web o landing page</li>
              <li>📱 Presenza su Google Maps</li>
              <li>⭐ Profilo su Yelp/TripAdvisor</li>
            </ul>
          </div>
        </div>
      </div>

      <button className="btn-secondary back-btn" onClick={onBack}>
        ← Torna alla Home
      </button>
    </div>
  )
}
