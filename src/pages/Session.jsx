import { Link } from 'react-router-dom';

const takeaways = [
  'Por qu\u00e9 el paradigma de eficiencia primero se est\u00e1 convirtiendo en una desventaja',
  'C\u00f3mo tratar la varianza como un activo en la planificaci\u00f3n de capacidad',
  'Qu\u00e9 significa en la pr\u00e1ctica la optimizaci\u00f3n de valor multidimensional',
  'El modelo de colaboraci\u00f3n humano-IA para equipos de WFM',
];

export default function Session() {
  return (
    <div>
      {/* Session Header */}
      <section style={{
        borderBottom: '1px solid var(--border)',
        padding: '60px 0',
        background: 'linear-gradient(180deg, #13151F 0%, #0F1117 100%)',
      }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20 }}>
            <span className="badge" style={{
              background: 'rgba(224, 92, 92, 0.15)',
              border: '1px solid rgba(224, 92, 92, 0.3)',
              color: '#E05C5C',
            }}>
              IA / ML
            </span>
            <span className="badge" style={{
              background: 'rgba(224, 92, 92, 0.08)',
              border: '1px solid rgba(224, 92, 92, 0.2)',
              color: '#E05C5C',
            }}>
              Nivel 4 &middot; Emergente
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 'normal',
            lineHeight: 1.2,
            color: '#F0EBE0',
            maxWidth: 700,
            marginBottom: 20,
          }}>
            Adaptive: Construyendo Sistemas de Fuerza Laboral para un Futuro (Impredecible)
          </h1>

          <div className="mono" style={{ fontSize: 13, color: '#888' }}>
            <span style={{ color: '#C9A227' }}>Ted Lango</span>, Kyodo Solutions
          </div>
          <div className="mono" style={{ fontSize: 12, color: '#666', marginTop: 6 }}>
            Martes, 28 de abril &middot; 9:15&ndash;10:30 AM
          </div>
        </div>
      </section>

      {/* La Premisa */}
      <section style={{ padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            La Premisa
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, color: '#CCC', fontSize: 16, lineHeight: 1.7 }}>
            <p>
              La gesti&oacute;n moderna de la fuerza laboral se construy&oacute; sobre cinco supuestos: que la demanda es
              predecible, los agentes son intercambiables, la eficiencia es el objetivo principal,
              las operaciones son estables y la capacidad humana es est&aacute;tica. Los cinco se est&aacute;n quebrando.
            </p>
            <p>
              Esta sesi&oacute;n gu&iacute;a a los profesionales a trav&eacute;s de las fuerzas que impulsan ese cambio &mdash;
              desde la automatizaci&oacute;n impulsada por IA hasta la fragmentaci&oacute;n de la fuerza laboral &mdash; y redefine la varianza
              no como un problema operativo a eliminar, sino como una se&ntilde;al que debe leerse.
            </p>
            <p>
              Los asistentes se llevar&aacute;n un marco para la optimizaci&oacute;n de valor multidimensional
              y una imagen concreta de c&oacute;mo luce la colaboraci&oacute;n humano-IA dentro de una
              funci&oacute;n de WFM de pr&oacute;xima generaci&oacute;n.
            </p>
          </div>
        </div>
      </section>

      <hr className="section-rule" style={{ maxWidth: 720, margin: '0 auto' }} />

      {/* Puntos Clave */}
      <section style={{ padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}>
            Puntos Clave
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {takeaways.map((t, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
              }}>
                <span className="mono" style={{ fontSize: 11, color: '#C9A227', marginTop: 3, flexShrink: 0 }}>
                  0{i + 1}
                </span>
                <span style={{ fontSize: 15, color: '#CCC', lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-rule" style={{ maxWidth: 720, margin: '0 auto' }} />

      {/* Sobre el Ponente */}
      <section style={{ padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Sobre el Ponente
          </div>

          <p style={{ fontSize: 15, color: '#CCC', lineHeight: 1.7, marginBottom: 24 }}>
            Ted Lango es fundador de Kyodo Solutions y autor de{' '}
            <em>Adaptive</em>, un marco de gesti&oacute;n de fuerza laboral para entornos
            impredecibles. Con m&aacute;s de 20 a&ntilde;os en WFM y operaciones, publica{' '}
            <em>Contact Center Compass</em> en LinkedIn (m&aacute;s de 800 suscriptores) y asesora
            a l&iacute;deres de centros de contacto en estrategia de fuerza laboral de pr&oacute;xima generaci&oacute;n.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="https://www.amazon.com/Adaptive-Building-Workforce-Systems-Unpredictable/dp/B0FZWDPH2M" target="_blank" rel="noopener noreferrer" className="ghost-btn" style={{ fontSize: 11 }}>
              Obtener el Libro &rarr;
            </a>
            <a href="https://www.linkedin.com/newsletters/contact-center-compass-7288583905652207616/" target="_blank" rel="noopener noreferrer" className="ghost-btn ghost-btn--secondary" style={{ fontSize: 11 }}>
              Leer el Bolet&iacute;n &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Register CTA */}
      <section style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '48px 0',
        textAlign: 'center',
      }}>
        <div className="container">
          <h2 style={{ fontSize: 22, fontWeight: 'normal', color: '#F0EBE0', marginBottom: 8 }}>
            &Uacute;nete a Ted en SWPP 2026
          </h2>
          <div className="mono" style={{ fontSize: 12, color: '#888', marginBottom: 24 }}>
            27&ndash;29 de abril, 2026 &middot; Omni Nashville Hotel
          </div>
          <a
            href="https://swpp.org/annual-conference/"
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-btn"
          >
            Inscr&iacute;bete Ahora &rarr;
          </a>
        </div>
      </section>
    </div>
  );
}
