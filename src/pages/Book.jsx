import { Link } from 'react-router-dom';

const themes = [
  'La varianza como señal',
  'Optimización multi-habilidad',
  'Trabajo en equipo humano-IA',
  'Más allá de las métricas centradas en eficiencia',
];

export default function Book() {
  return (
    <div>
      {/* Book Section */}
      <section style={{ padding: '80px 0 60px' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(240px, 320px) 1fr',
            gap: 60,
            alignItems: 'start',
          }}>
            {/* Book Cover */}
            <a
              href="https://www.amazon.com/Adaptive-Building-Workforce-Systems-Unpredictable/dp/B0FZWDPH2M"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block' }}
            >
              <img
                src="/adaptive-cover.jpg"
                alt="Adaptive: Building Workforce Systems for an (Unpredictable) Future by Ted Lango"
                style={{
                  width: '100%',
                  borderRadius: 4,
                  border: '1px solid rgba(201, 162, 39, 0.2)',
                  transition: 'border-color 0.2s',
                }}
                onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(201, 162, 39, 0.5)'}
                onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(201, 162, 39, 0.2)'}
              />
            </a>

            {/* Book Info */}
            <div>
              <div className="mono" style={{
                fontSize: 10,
                letterSpacing: '0.2em',
                color: '#C9A227',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                El Libro
              </div>

              <h1 style={{
                fontSize: 'clamp(24px, 3vw, 34px)',
                fontWeight: 'normal',
                color: '#F0EBE0',
                lineHeight: 1.3,
                marginBottom: 8,
              }}>
                Adaptive
              </h1>

              <p className="mono" style={{ fontSize: 12, color: '#888', marginBottom: 24 }}>
                por Ted Lango
              </p>

              <p style={{
                fontSize: 16,
                color: '#C9A227',
                fontStyle: 'italic',
                marginBottom: 24,
                lineHeight: 1.5,
              }}>
                El marco de WFM construido para la varianza, no en contra de ella.
              </p>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                color: '#CCC',
                fontSize: 15,
                lineHeight: 1.7,
                marginBottom: 32,
              }}>
                <p>
                  <em>Adaptive</em> desafía las cinco suposiciones que han gobernado la gestión
                  de fuerza laboral durante décadas. Basado en investigación de operaciones y
                  modelado probabilístico, ofrece a los profesionales un marco para planificar
                  en condiciones de incertidumbre genuina. Lectura obligatoria para líderes de
                  WFM que operan en la era de la IA.
                </p>
              </div>

              <div className="mono" style={{
                fontSize: 10,
                letterSpacing: '0.15em',
                color: '#888',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}>
                Temas Clave
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 36 }}>
                {themes.map((t, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ color: '#C9A227', fontSize: 8 }}>&bull;</span>
                    <span style={{ fontSize: 14, color: '#CCC' }}>{t}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <a href="https://www.amazon.com/Adaptive-Building-Workforce-Systems-Unpredictable/dp/B0FZWDPH2M" target="_blank" rel="noopener noreferrer" className="ghost-btn">
                  Obtener el Libro &rarr;
                </a>
                <Link to="/session/adaptive" className="ghost-btn ghost-btn--secondary">
                  Escucha a Ted en SWPP &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '56px 0',
        textAlign: 'center',
      }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <p style={{
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            color: '#F0EBE0',
            lineHeight: 1.5,
            fontStyle: 'italic',
            marginBottom: 20,
          }}>
            &ldquo;Las cinco suposiciones que construyeron la gestión de fuerza laboral moderna se están rompiendo.
            Esto es lo que viene.&rdquo;
          </p>
          <div className="mono" style={{ fontSize: 12, color: '#C9A227' }}>
            &mdash; Ted Lango, <em>Adaptive</em>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
