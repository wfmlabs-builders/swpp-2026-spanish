const topics = [
  { num: 18, title: 'Agentes de Voz con IA en el Contact Center', desc: 'Qué pasa cuando la voz al otro lado no es humana — y tu equipo de WFM aún tiene que planificar para ello.' },
  { num: 17, title: 'La Trampa de la Precisión en el Pronóstico', desc: 'Por qué obsesionarse con la precisión del pronóstico podría estar costándote más que la varianza misma.' },
  { num: 16, title: 'WFM de Back Office: Por Fin Listo para el Prime Time', desc: 'Programación basada en tareas, gestión de backlog, y por qué el back office es la próxima frontera del WFM.' },
  { num: 15, title: 'Programación en la Era Híbrida', desc: 'Flexible, remoto e híbrido — los supuestos de programación que ya no aplican.' },
  { num: 14, title: 'Lo Que Erlang Hizo Mal (y Bien)', desc: 'Una opinión honesta desde la práctica sobre el modelo que todos usamos pero rara vez cuestionamos.' },
  { num: 13, title: 'El Caso Contra la Adherencia como KPI', desc: 'Por qué medir la adherencia al horario podría estar midiendo algo completamente equivocado.' },
];

export default function Newsletter() {
  return (
    <div>
      {/* Header */}
      <section style={{ padding: '80px 0 60px' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#C9A227',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Boletín
          </div>

          <h1 style={{
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 'normal',
            color: '#F0EBE0',
            marginBottom: 12,
          }}>
            Contact Center Compass
          </h1>

          <p style={{ fontSize: 17, color: '#999', maxWidth: 560, lineHeight: 1.6, marginBottom: 20 }}>
            Inteligencia WFM para líderes de operaciones navegando la era de la IA.
          </p>

          <div className="mono" style={{
            display: 'flex',
            gap: 20,
            fontSize: 11,
            color: '#666',
            flexWrap: 'wrap',
            marginBottom: 36,
          }}>
            <span>Publicado en LinkedIn</span>
            <span style={{ color: '#444' }}>&middot;</span>
            <span>801 suscriptores</span>
            <span style={{ color: '#444' }}>&middot;</span>
            <span>18 ediciones</span>
          </div>

          {/* Subscribe */}
          <div style={{
            padding: '32px',
            border: '1px solid var(--border)',
            borderRadius: 4,
            background: 'var(--surface)',
            marginBottom: 60,
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 'normal', color: '#F0EBE0', marginBottom: 10 }}>
              Mantente a la vanguardia
            </h3>
            <p style={{ fontSize: 14, color: '#888', marginBottom: 24, lineHeight: 1.5 }}>
              Nuevas ediciones mensuales. Estrategia WFM práctica, no marketing de proveedores.
            </p>
            <a
              href="https://www.linkedin.com/newsletters/contact-center-compass-7288583905652207616/"
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn"
            >
              Suscríbete en LinkedIn &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Recent Topics */}
      <section style={{ paddingBottom: 80 }}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="mono" style={{
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#888',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}>
            Temas Recientes
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 12,
          }}>
            {topics.map(t => (
              <div key={t.num} style={{
                padding: '20px',
                border: '1px solid var(--border)',
                borderRadius: 4,
                background: 'rgba(255,255,255,0.015)',
              }}>
                <div className="mono" style={{
                  fontSize: 10,
                  color: '#C9A227',
                  marginBottom: 8,
                }}>
                  #{t.num}
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 'normal', color: '#F0EBE0', marginBottom: 8 }}>
                  {t.title}
                </h3>
                <p style={{ fontSize: 12, color: '#777', lineHeight: 1.5 }}>
                  {t.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mono" style={{
            fontSize: 11,
            color: '#555',
            marginTop: 24,
            textAlign: 'center',
          }}>
            Ediciones 2&ndash;17 archivadas. Nuevas ediciones mensuales.
          </div>
        </div>
      </section>
    </div>
  );
}
