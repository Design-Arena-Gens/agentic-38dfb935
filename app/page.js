'use client';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '1rem 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <nav style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>🐕 Golden Dreams</h1>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#chi-siamo" style={{ color: 'white', textDecoration: 'none' }}>Chi Siamo</a>
            <a href="#cuccioli" style={{ color: 'white', textDecoration: 'none' }}>Cuccioli</a>
            <a href="#contatti" style={{ color: 'white', textDecoration: 'none' }}>Contatti</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: 'white'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '3rem',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Allevamento Golden Retriever
          </h2>
          <p style={{
            fontSize: '1.3rem',
            color: '#555',
            lineHeight: '1.8'
          }}>
            Cuccioli di eccellenza, cresciuti con amore e dedizione
          </p>
          <div style={{
            marginTop: '2rem',
            height: '400px',
            background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '6rem'
          }}>
            🐕‍🦺
          </div>
        </div>
      </section>

      {/* Chi Siamo */}
      <section id="chi-siamo" style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          textAlign: 'center',
          marginBottom: '3rem',
          color: '#333'
        }}>
          Chi Siamo
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❤️</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Passione</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              Da oltre 15 anni alleviamo Golden Retriever con dedizione e professionalità.
              La nostra passione è crescere cuccioli sani, equilibrati e felici.
            </p>
          </div>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Qualità</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              Selezioniamo attentamente le nostre linee di sangue per garantire salute,
              carattere eccellente e conformità agli standard di razza ENCI/FCI.
            </p>
          </div>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏡</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Famiglia</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              I nostri cani vivono con noi in casa. I cuccioli crescono in un ambiente
              familiare, socializzando sin dai primi giorni di vita.
            </p>
          </div>
        </div>
      </section>

      {/* Cuccioli */}
      <section id="cuccioli" style={{
        padding: '4rem 2rem',
        background: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            textAlign: 'center',
            marginBottom: '2rem',
            color: '#333'
          }}>
            I Nostri Cuccioli
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '1.2rem',
            color: '#666',
            marginBottom: '3rem',
            maxWidth: '800px',
            margin: '0 auto 3rem'
          }}>
            Tutti i nostri cuccioli vengono consegnati con:
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            {[
              { icon: '📋', title: 'Pedigree ENCI', desc: 'Certificato genealogico ufficiale' },
              { icon: '💉', title: 'Vaccinazioni', desc: 'Prime vaccinazioni e sverminazioni' },
              { icon: '🩺', title: 'Controlli Veterinari', desc: 'Visita completa pre-consegna' },
              { icon: '📱', title: 'Microchip', desc: 'Iscrizione anagrafe canina' },
              { icon: '📚', title: 'Assistenza', desc: 'Supporto continuo post-vendita' },
              { icon: '🎁', title: 'Kit Cucciolo', desc: 'Cibo, giochi e coperta con odore mamma' }
            ].map((item, i) => (
              <div key={i} style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '2rem',
                borderRadius: '15px',
                color: 'white',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            padding: '3rem',
            borderRadius: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#333' }}>
              Cuccioli Disponibili
            </h3>
            <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem' }}>
              Contattaci per informazioni sulla disponibilità delle prossime cucciolate
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '8rem' }}>🐕</div>
              <div style={{ fontSize: '8rem' }}>🐕</div>
              <div style={{ fontSize: '8rem' }}>🐕</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contatti */}
      <section id="contatti" style={{
        padding: '4rem 2rem',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          textAlign: 'center',
          marginBottom: '3rem',
          color: '#333'
        }}>
          Contattaci
        </h2>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem',
              fontSize: '1.2rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📞</span>
              <div>
                <strong>Telefono:</strong><br/>
                <a href="tel:+393331234567" style={{ color: '#667eea', textDecoration: 'none' }}>
                  +39 333 123 4567
                </a>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.5rem',
              fontSize: '1.2rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📧</span>
              <div>
                <strong>Email:</strong><br/>
                <a href="mailto:info@goldendreams.it" style={{ color: '#667eea', textDecoration: 'none' }}>
                  info@goldendreams.it
                </a>
              </div>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '1.2rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📍</span>
              <div>
                <strong>Dove Siamo:</strong><br/>
                <span style={{ color: '#666' }}>Provincia di Milano, Lombardia</span>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <p style={{ color: '#555', lineHeight: '1.8', margin: 0 }}>
              <strong>Visite su appuntamento</strong><br/>
              Saremo felici di farti conoscere i nostri Golden Retriever e rispondere a tutte le tue domande!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '3rem 2rem',
        marginTop: '4rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>🐕 Golden Dreams</h3>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2rem' }}>
            Allevamento Amatoriale Riconosciuto ENCI/FCI
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            <span>📱 Social Media</span>
            <span>📸 Instagram</span>
            <span>👍 Facebook</span>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            © 2024 Golden Dreams. Tutti i diritti riservati.<br/>
            Allevamento con affisso ENCI - Partita IVA: IT12345678901
          </p>
        </div>
      </footer>
    </div>
  );
}
