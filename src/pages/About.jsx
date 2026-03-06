const credentials = [
  '20+ A\u00f1os en WFM',
  'Autor: Adaptive',
  '801 Suscriptores del Bolet\u00edn',
  'Ponente SWPP 2026',
];

const services = [
  {
    title: 'Evaluaci\u00f3n y Transformaci\u00f3n de WFM',
    desc: 'Evaluaci\u00f3n integral de la madurez en gesti\u00f3n de fuerza laboral con hojas de ruta accionables para la mejora operativa.',
  },
  {
    title: 'Modernizaci\u00f3n de Planificaci\u00f3n de Capacidad',
    desc: 'Vaya m\u00e1s all\u00e1 de la planificaci\u00f3n basada en Erlang hacia la optimizaci\u00f3n de valor multidimensional y el modelado probabil\u00edstico.',
  },
  {
    title: 'Estrategia de Integraci\u00f3n de IA',
    desc: 'Marcos estrat\u00e9gicos para el dise\u00f1o de fuerza laboral humano-IA que entregan resultados medibles, no demostraciones de proveedores.',
  },
];

export default function About() {
  return (
    <div>
      {/* Ted Lango */}
      <section style={{ padding: '80px 0 60px' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Acerca de
          </div>

          <h1 style={{
            fontSize: 'clamp(24px, 3.5vw, 36px)',
            fontWeight: 'normal',
            color: '#F0EBE0',
            lineHeight: 1.3,
            marginBottom: 32,
          }}>
            Estratega de Contact Center. Autor. Profesional de WFM.
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, color: '#CCC', fontSize: 15, lineHeight: 1.7 }}>
            <p>
              Ted Lango ha dedicado m&aacute;s de 20 a&ntilde;os a la gesti&oacute;n de fuerza laboral y
              operaciones de contact center, desde analista de primera l&iacute;nea hasta asesor
              estrat&eacute;gico. Su carrera abarca la transformaci&oacute;n empresarial de WFM, la
              modernizaci&oacute;n de planificaci&oacute;n de capacidad y la intersecci&oacute;n emergente
              entre la IA y el dise&ntilde;o de fuerza laboral.
            </p>
            <p>
              Es autor de <em>Adaptive: Building Workforce Systems for an
              (Unpredictable) Future</em>, un marco que desaf&iacute;a las cinco suposiciones
              que gobiernan el WFM tradicional. El libro se basa en investigaci&oacute;n de
              operaciones, modelado probabil&iacute;stico y experiencia real de implementaci&oacute;n.
            </p>
            <p>
              Como fundador de Kyodo Solutions, Ted asesora a l&iacute;deres de contact center sobre
              estrategia de fuerza laboral de pr&oacute;xima generaci&oacute;n. Publica{' '}
              <em>Contact Center Compass</em>, un bolet&iacute;n de LinkedIn con 801 suscriptores
              que cubre inteligencia de WFM para l&iacute;deres de operaciones que navegan la era
              de la IA. Radicado en Miami.
            </p>
          </div>

          {/* Credential strip */}
          <div style={{
            display: 'flex',
            gap: 0,
            marginTop: 40,
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            flexWrap: 'wrap',
          }}>
            {credentials.map((c, i) => (
              <div key={i} className="mono" style={{
                flex: '1 1 auto',
                padding: '14px 20px',
                fontSize: 11,
                color: '#888',
                letterSpacing: '0.05em',
                borderLeft: i > 0 ? '1px solid var(--border)' : 'none',
                textAlign: 'center',
                minWidth: 160,
              }}>
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-rule" style={{ maxWidth: 800, margin: '0 auto' }} />

      {/* Kyodo Solutions */}
      <section style={{ padding: '60px 0' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Kyodo Solutions
          </div>

          <h2 style={{
            fontSize: 'clamp(22px, 3vw, 30px)',
            fontWeight: 'normal',
            color: '#F0EBE0',
            marginBottom: 16,
          }}>
            Estrategia de Fuerza Laboral para la Era Adaptativa
          </h2>

          <p style={{ fontSize: 15, color: '#999', lineHeight: 1.7, marginBottom: 40 }}>
            Consultor&iacute;a boutique enfocada en transformaci&oacute;n de WFM, modernizaci&oacute;n
            de planificaci&oacute;n de capacidad y dise&ntilde;o de fuerza laboral humano-IA.
            Ayudamos a l&iacute;deres de contact center a pasar de operaciones centradas en
            eficiencia a sistemas optimizados por valor.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
          }}>
            {services.map((s, i) => (
              <div key={i} style={{
                padding: '24px',
                border: '1px solid var(--border)',
                borderRadius: 4,
                background: 'rgba(255,255,255,0.015)',
              }}>
                <div className="mono" style={{
                  fontSize: 10,
                  color: '#C9A227',
                  letterSpacing: '0.1em',
                  marginBottom: 10,
                }}>
                  0{i + 1}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 'normal', color: '#F0EBE0', marginBottom: 10 }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 13, color: '#888', lineHeight: 1.5 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            <a href="mailto:ted@kyodosolutions.com" className="ghost-btn">
              Trabaja con Ted &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
