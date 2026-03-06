import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 'foundations',
    label: 'Fundamentos',
    sublabel: 'Mecanica Central de WFM',
    level: 1,
    color: '#2D6A4F',
    accent: '#52B788',
    icon: '\u25FC',
    sessions: [
      { title: 'Forecasting Basics: Predicting for Months, Weeks, Days, and Intervals', speaker: 'Penny Reynolds', day: 'Lun', desc: 'Una mirada integral al proceso de pronostico desde proyecciones anuales a largo plazo hasta pronosticos de intervalos a corto plazo. Aprenda los metodos, las matematicas y las mejores practicas detras de una prediccion precisa de la demanda.' },
      { title: 'Essentials of Staffing: Models and Calculations for Contact Center Staff', speaker: 'Penny Reynolds', day: 'Lun', desc: 'Comprenda los modelos fundamentales de dotacion de personal — Erlang C, simulacion y sus variaciones — y como aplicarlos para calcular los requisitos basicos de personal para cualquier operacion de centro de contacto.' },
      { title: 'Staffing Tradeoffs: Achieving a Balance of Service, Occupancy, and Cost', speaker: 'Penny Reynolds', day: 'Lun', desc: 'Explore la relacion inversa entre el nivel de servicio y la ocupacion, y aprenda como encontrar el punto de equilibrio adecuado que cumpla tanto con las expectativas del cliente como con las restricciones presupuestarias.' },
      { title: 'Scheduling Strategies: Definitions and Decisions for Successful Schedules', speaker: 'Penny Reynolds', day: 'Mar', desc: 'Desde definiciones de turnos hasta estrategias de generacion de horarios, esta sesion cubre las decisiones que impulsan una programacion efectiva y como alinear los horarios con los requisitos de personal.' },
      { title: 'Managing Schedule Adherence: Creating an In-Place and On-Time Culture', speaker: 'Penny Reynolds', day: 'Mar', desc: 'Estrategias practicas para medir, gestionar y mejorar la adherencia al horario. Aprenda como construir una cultura de responsabilidad sin microgestionar a su fuerza laboral.' },
      { title: 'Managing Daily Service: An Intra-Day Plan to Keep Staffing and Service on Track', speaker: 'Penny Reynolds', day: 'Mar', desc: 'Tacticas de gestion en tiempo real para cuando el dia no sale segun lo planeado. Aprenda los disparadores, respuestas y rutas de escalamiento que mantienen los niveles de servicio en el objetivo.' },
      { title: 'Signs of Success: Metrics and Measures of WFM Performance', speaker: 'Penny Reynolds', day: 'Mar', desc: 'Cuales metricas realmente importan para el exito de WFM? Esta sesion separa la senal del ruido, cubriendo la precision del pronostico, la eficiencia del horario y los KPIs que impulsan el rendimiento operativo.' },
      { title: 'WFM \u2013 The Foundation: Why Every Business Needs Strong Workforce Management', speaker: 'Juanita Coley, Solid Rock Consulting', day: 'Lun', desc: 'Un argumento convincente de por que WFM es la columna vertebral operativa de cualquier organizacion orientada al cliente. Aprenda como posicionar WFM como una funcion estrategica, no solo una herramienta de programacion.' },
      { title: 'Workforce Management Certification Workshop (CWPP)', speaker: 'Holcombe & Baxter', day: 'Mar', desc: 'Taller intensivo de preparacion para la certificacion de Profesional Certificado en Planificacion de Fuerza Laboral (CWPP) de SWPP. Cubre todos los dominios del examen con preguntas de practica y orientacion experta.' },
      { title: 'Workforce Management Certification Practice Bee', speaker: 'Holcombe & Baxter', day: 'Mar', desc: 'Sesion de practica interactiva estilo concurso para candidatos a la certificacion CWPP. Ponga a prueba sus conocimientos en un formato divertido y competitivo e identifique areas para estudio adicional.' },
    ],
  },
  {
    id: 'operational',
    label: 'Operacional',
    sublabel: 'WFM Aplicado y Expandido',
    level: 2,
    color: '#1D3D6E',
    accent: '#4A90D9',
    icon: '\u25C6',
    sessions: [
      { title: 'Implementing Back Office Short-Term Forecasting & Task-Based Scheduling', speaker: 'Denman & Castro, Progressive Insurance', day: 'Lun', desc: 'Progressive Insurance comparte su experiencia implementando pronosticos a corto plazo y programacion basada en tareas en operaciones de back office. Desafios reales de implementacion, soluciones y resultados.' },
      { title: 'Back Office Task-Based Scheduling and Short-Term Forecasting', speaker: 'LaValliere & Castro, Progressive Insurance', day: 'Mar', desc: 'Inmersion profunda en la mecanica de la programacion basada en tareas — como descomponer el trabajo de back office en unidades programables y pronosticar la demanda cuando los patrones tradicionales de llamadas no aplican.' },
      { title: 'Beyond the Contact Center: Expanding WFM into Middle and Back Office', speaker: 'Nathan Stearns, NiCE', day: 'Lun', desc: 'Una hoja de ruta para extender los principios de WFM mas alla del centro de contacto. Aprenda los desafios unicos de la planificacion de fuerza laboral en middle y back office y como la tecnologia habilita la expansion.' },
      { title: 'To the Back Office and Beyond with Workforce Management', speaker: 'Panel: Dobson, Fetters, Lanier', day: 'Lun', desc: 'Panel de discusion con profesionales que han expandido exitosamente WFM a operaciones de back office. Escuche sus estrategias, obstaculos y lecciones aprendidas.' },
      { title: 'Spilling the Beans: Brewing the Perfect Shrinkage Strategy', speaker: 'Marshall Lee, Human Numbers', day: 'Mar', desc: 'La reduccion es a menudo la variable mas incomprendida en los calculos de dotacion de personal. Esta sesion desmitifica las categorias de reduccion, los enfoques de medicion y las estrategias para gestionarla eficazmente.' },
      { title: 'WFM Live Lab: Fix Any Day in 30 Minutes', speaker: 'Kevin Zimmerman, Jim Moran & Associates', day: 'Mar', desc: 'Taller interactivo donde los asistentes trabajan con escenarios reales intra-dia. Practique el proceso de toma de decisiones para recuperarse de errores de pronostico, ausencias inesperadas y picos de volumen.' },
      { title: 'Schedule Adherence Tips in a Virtual Environment', speaker: 'Stephanie Parker, Gant Travel', day: 'Mie', desc: 'El trabajo remoto e hibrido ha cambiado las reglas de la adherencia. Aprenda consejos practicos para mantener la disciplina de horarios cuando sus agentes no estan en el edificio.' },
      { title: 'Best Practices in Schedule Creativity', speaker: 'Panel: Holcombe, Thomas, Muzillo', day: 'Mie', desc: 'La programacion creativa no se trata solo de flexibilidad — se trata de encontrar soluciones innovadoras que satisfagan tanto los requisitos operativos como las preferencias de los empleados. Escuche que esta funcionando.' },
      { title: 'Build It Live \u2013 Capacity Planning: How to Learn to Love the Process', speaker: 'Adrien Seldon, Seldon Solutions', day: 'Mar', desc: 'Vea como se construye un plan de capacidad desde cero en tiempo real. Esta demostracion en vivo recorre cada paso desde la recopilacion de datos hasta la entrega de un plan terminado.' },
      { title: 'Deploying Schedule Optimization Capabilities Using Third Party Software', speaker: 'Garza & Moseby, YouTube', day: 'Mar', desc: 'El equipo de YouTube comparte su experiencia implementando herramientas de optimizacion de horarios de terceros. Cubre evaluacion de proveedores, implementacion y medicion de mejoras en la optimizacion.' },
      { title: '60 Ideas in 60 Minutes \u2013 WFM Tips & Techniques', speaker: 'Peer Panel', day: 'Mie', desc: 'Sesion rapida donde profesionales de WFM comparten sus mejores consejos, trucos y tecnicas. Una idea por minuto — garantizado que se llevara algo para aplicar.' },
      { title: '60 Ideas in 60 Minutes \u2013 Making the Most of Your WFM Software', speaker: 'Vendor Panel', day: 'Mie', desc: 'Los proveedores de software de WFM comparten sus secretos mejor guardados y consejos de usuarios avanzados. Aprenda funciones que no sabia que existian y flujos de trabajo que maximizan su inversion en tecnologia.' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analitica',
    sublabel: 'Modelado e Inteligencia de Capacidad',
    level: 3,
    color: '#6B3A7D',
    accent: '#B07FCC',
    icon: '\u25B2',
    sessions: [
      { title: 'Beyond the Basics \u2013 What-if Scenario Modeling', speaker: 'Alpern, Cinareo & Spurlock, Fabletics', day: 'Lun', desc: 'Vaya mas alla de los planes de capacidad estaticos con modelado de escenarios. Aprenda como construir modelos hipoteticos que prueben supuestos, cuantifiquen riesgos y den a la direccion la confianza para tomar decisiones.' },
      { title: 'Using Your Capacity Planning Spreadsheets to Do Great What-Ifs', speaker: 'Ric & Chris Kosiba, Real Numbers', day: 'Lun', desc: 'No necesita software costoso para hacer analisis hipoteticos poderosos. Los Kosiba muestran como aprovechar sus hojas de calculo existentes para una planificacion de escenarios sofisticada.' },
      { title: 'Seven Tips and Tricks for Capacity Planning (And a Smidge of AI)', speaker: 'Kosiba & Kline, Real Numbers', day: 'Mar', desc: 'Tecnicas practicas de planificacion de capacidad con un toque de IA. Siete consejos accionables que mejoran la precision y eficiencia de la planificacion, del equipo detras de Real Numbers.' },
      { title: 'Leveraging Advanced Analytics & BI Tools in Workforce Capacity Planning at U.S. Bank', speaker: 'Olson, Becze, Stevenson & Martinson, U.S. Bank', day: 'Mar', desc: 'U.S. Bank comparte como han integrado analitica avanzada y herramientas de BI en su proceso de planificacion de capacidad. Conocimientos reales a escala empresarial sobre arquitectura de datos y visualizacion.' },
      { title: 'Capacity Planning at RCI: Inbound, Outbound, and Blended Teams', speaker: 'Scott Morgan, RCI', day: 'Mar', desc: 'La planificacion de capacidad se complica cuando se combinan equipos de entrada, salida y multihabilidad. RCI comparte su enfoque para planificar a traves de diversos tipos de contacto.' },
      { title: 'Bridging the BPO Visibility Gap: Leveraging WFM and Analytics', speaker: 'Coert & Macolor, Google', day: 'Mie', desc: 'Cuando su fuerza laboral esta tercerizada, la visibilidad es la primera victima. El equipo de Google comparte como usan analitica de WFM para cerrar la brecha de visibilidad del BPO y mantener el control operativo.' },
      { title: 'Sharing Key Metrics for Continuous Improvement', speaker: 'Panel: Marcella, Liriano, Seldon', day: 'Mar', desc: 'Cuales metricas impulsan la mejora continua y como se comparten eficazmente? Panel de discusion sobre seleccion de metricas, visualizacion y los ciclos de retroalimentacion que crean cambios duraderos.' },
      { title: 'Are We Measuring The Right Things?', speaker: 'Todd Hixson, Personify Health', day: 'Mar', desc: 'Un examen provocador de si las metricas tradicionales de WFM realmente impulsan los resultados que nos importan. Cuestione sus supuestos sobre que medir y por que.' },
      { title: 'Determining the Best Measures of WFM Success', speaker: 'Panel: Hilliard, Dobson, Rhodes', day: 'Mar', desc: 'Panel de discusion sobre como definir y medir el exito de WFM. Mas alla de la precision del pronostico y la adherencia — como se ve realmente una funcion de WFM verdaderamente exitosa?' },
    ],
  },
  {
    id: 'aiml',
    label: 'IA / ML',
    sublabel: 'Aprendizaje Automatico y Tecnologia Emergente',
    level: 4,
    color: '#7A2020',
    accent: '#E05C5C',
    icon: '\u25CF',
    sessions: [
      { title: 'Generative AI Effectiveness in Workforce Management', speaker: 'Joey Campbell, Google', day: 'Lun', desc: 'Google examina donde la IA generativa realmente aporta valor en WFM — y donde no. Corte a traves del ruido con datos reales sobre la efectividad de la IA en operaciones de fuerza laboral.' },
      { title: 'Bringing Machine Learning to Life in Capacity Planning at U.S. Bank', speaker: 'Olson, Becze, Stevenson & Martinson, U.S. Bank', day: 'Lun', desc: 'El viaje de U.S. Bank desde la planificacion de capacidad tradicional hasta el pronostico impulsado por ML. Cubre seleccion de modelos, entrenamiento, validacion y el cambio organizacional necesario para confiar en los modelos.' },
      { title: 'Real-Time or Bust: Turning AI Hype into WFM ROI', speaker: 'Damon Spurlock, Fabletics', day: 'Lun', desc: 'Fabletics comparte su enfoque pragmatico de la IA en WFM. Enfoque en aplicaciones en tiempo real que entregan ROI medible, no proyectos cientificos que nunca salen del laboratorio.' },
      { title: 'Agent Co-Pilot AI \u2013 Lessons Learned and Actualized Returns', speaker: 'Blanton & Wood, North', day: 'Lun', desc: 'Resultados reales de implementar copilotos de IA junto a agentes humanos. Lecciones aprendidas sobre implementacion, adopcion por parte de los agentes y los retornos reales frente a las promesas de los proveedores.' },
      { title: 'Precision Forecasting with Python Prophet: Hyperparameter Tuning', speaker: 'Hernandez & Macaspac, Barclays', day: 'Mie', desc: 'Inmersion tecnica profunda en el uso de Facebook Prophet para pronosticos de WFM. Barclays comparte su enfoque de ajuste de hiperparametros y como lograron mejoras de precision sobre los metodos tradicionales.' },
      { title: 'Partnering with AI: The Next Evolution of Workforce Management', speaker: 'Troy Plott, NiCE', day: 'Mar', desc: 'Como la IA transforma WFM de reactivo a predictivo. Explore el modelo de asociacion donde la IA maneja el reconocimiento de patrones y los humanos manejan las decisiones de juicio.' },
      { title: 'The Future is WFM: The Hybrid Workforce (AI + Humans)', speaker: 'Juanita Coley, Solid Rock Consulting', day: 'Mar', desc: 'La fuerza laboral del futuro no es toda humana ni toda IA — es hibrida. Aprenda como planificar, dotar de personal y gestionar una fuerza laboral donde humanos y agentes de IA trabajan lado a lado.' },
      { title: 'Curriculum-to-Cognition Apprenticeship Model', speaker: 'Donnelly & Hostetler, Home Depot', day: 'Mar', desc: 'El modelo innovador de Home Depot para desarrollar capacidades de IA dentro de equipos de WFM. Un enfoque estructurado de aprendizaje que construye alfabetizacion en IA desde cero.' },
      { title: "YouTube's Support Operations Transformation: Agentic AI & Automated Planning", speaker: 'Decena & Wang, YouTube', day: 'Lun', desc: 'YouTube revela como la IA agente esta transformando sus operaciones de soporte. Planificacion automatizada, asignacion dinamica de recursos y las decisiones arquitectonicas que lo hicieron posible.' },
      { title: 'Adaptive: Building Workforce Systems for an (Unpredictable) Future', speaker: 'Ted Lango, Kyodo Solutions', day: 'Mar', highlight: true, link: '/session/adaptive', desc: 'Los cinco supuestos que construyeron el WFM moderno se estan rompiendo. Esta sesion reenmarca la varianza como senal, introduce la optimizacion de valor multidimensional y presenta un marco concreto de colaboracion humano-IA para el WFM de proxima generacion.' },
    ],
  },
  {
    id: 'strategy',
    label: 'Estrategia',
    sublabel: 'Liderazgo, Cambio y Diseno Organizacional',
    level: 3,
    color: '#5C4A00',
    accent: '#C9A227',
    icon: '\u2605',
    sessions: [
      { title: 'Selling Workforce Topics to the Executive Level', speaker: 'Panel: Hovasse, Rivera, Osterman, Pierce', day: 'Lun', desc: 'Como obtener el apoyo ejecutivo para iniciativas de WFM? Panel de lideres que han vendido exitosamente estrategias de fuerza laboral a audiencias de nivel C comparten sus marcos y tecnicas de persuasion.' },
      { title: 'Strategic Partnership: WFM + HR + Operations', speaker: 'Kirwyn Adderley, Walgreens', day: 'Lun', desc: 'WFM no opera en un vacio. Walgreens comparte como construir alianzas estrategicas entre WFM, RRHH y Operaciones crea alineacion y amplifica el impacto.' },
      { title: 'Communicating WFM Across Your Organization', speaker: 'Panel: Persico, Krauth, Felice', day: 'Lun', desc: 'Los conocimientos de WFM solo son valiosos si los interesados los entienden. Aprenda estrategias de comunicacion que traducen conceptos complejos de WFM a un lenguaje que resuena en toda la organizacion.' },
      { title: 'From Chaos to Clarity: Building a Strategic Operations Team', speaker: 'Rafael Liriano, LanguageLine Solutions', day: 'Lun', desc: 'El viaje de la lucha reactiva contra incendios a la planificacion estrategica de operaciones. LanguageLine Solutions comparte como transformaron la estructura y mentalidad de su equipo de operaciones.' },
      { title: 'Change Management Driven Collaboration (ADKAR Model)', speaker: 'Patricia Sinclair, Humana Military', day: 'Lun', desc: 'Aplicacion del modelo de gestion del cambio ADKAR a transformaciones de WFM. Humana Military comparte como la gestion estructurada del cambio impulsa la adopcion y la mejora sostenida.' },
      { title: 'The Art of the Merge: Integrating WFM into a Large Organization', speaker: 'West & Abugan, Hilton Grand Vacations', day: 'Mar', desc: 'Cuando las organizaciones se fusionan, los equipos de WFM colisionan. Hilton Grand Vacations comparte el arte de integrar funciones de WFM — sistemas, procesos y personas — en una operacion unificada.' },
      { title: 'Building a Capacity Framework for Effective Stakeholder Support', speaker: 'Cessna & Janiga-Stoll, Northwestern Mutual', day: 'Lun', desc: 'El enfoque de Northwestern Mutual para construir un marco de planificacion de capacidad que sirva a multiples interesados. Como equilibrar demandas competitivas y entregar planes en los que todos confien.' },
      { title: 'The Future Forum for Workforce Management', speaker: 'Panel: Graczyk, McFatridge', day: 'Lun', desc: 'Hacia donde se dirige WFM? Lideres de opinion de la industria discuten las tendencias, tecnologias y cambios organizacionales que definiran la proxima decada de gestion de fuerza laboral.' },
      { title: 'Breaking Down Silos', speaker: 'Panel: McGary, Parks, Tifft', day: 'Mie', desc: 'Los silos organizacionales son el enemigo de un WFM efectivo. Panel de discusion sobre estrategias para derribar barreras entre departamentos y crear una verdadera colaboracion interfuncional.' },
      { title: 'Building & Evolving WFM', speaker: 'Lanier, CNA & Campbell, Raymond James', day: 'Mie', desc: 'Dos organizaciones en diferentes etapas de madurez de WFM comparten sus historias de evolucion. Desde construir una funcion de WFM desde cero hasta evolucionar una ya establecida — lecciones para cada etapa.' },
      { title: 'Ask the Workforce Wizard', speaker: 'Expert Panel', day: 'Mar', desc: 'Traiga sus preguntas mas dificiles de WFM a un panel de expertos. Formato abierto de preguntas y respuestas que cubre pronosticos, programacion, analitica, tecnologia y desarrollo profesional.' },
      { title: 'How WFM can Drive Performance and Productivity', speaker: 'Watkinson & Williams, Amplix', day: 'Mar', desc: 'WFM no se trata solo de tener el numero correcto de personas — se trata de impulsar el rendimiento. Aprenda como las practicas de WFM influyen directamente en la productividad de los agentes y los resultados operativos.' },
    ],
  },
  {
    id: 'people',
    label: 'Personas',
    sublabel: 'Cultura, EX y Carrera',
    level: 2,
    color: '#2A4A5E',
    accent: '#5BA3C9',
    icon: '\u2666',
    sessions: [
      { title: 'Fearless CX: Leading Through Change and Disengagement', speaker: 'Nate Brown, Metric Sherpa', day: 'Mar', desc: 'La fatiga del cambio es real, y la desconexion es su sintoma. Nate Brown presenta un marco de liderazgo CX sin miedo que mantiene la energia del equipo a traves de la transformacion constante.' },
      { title: 'Moments That Matter: How WFM Decisions Can Prevent Agent Burnout', speaker: 'Gaffney & McCormick, Call Design', day: 'Mar', desc: 'Cada decision de programacion impacta el bienestar del agente. Aprenda como identificar los "momentos que importan" de WFM y tomar decisiones que prevengan el agotamiento antes de que comience.' },
      { title: 'Beyond the Metrics: Humanizing WFM and Tailoring to Your Industry', speaker: 'Shantae Williams, Ally Financial', day: 'Mar', desc: 'WFM no es una solucion unica para todos. Ally Financial comparte como han humanizado su enfoque de WFM y adaptado practicas a su contexto industrial especifico y cultura laboral.' },
      { title: 'No Cap: Decoding the Multi-Gen Workforce for 2026 WFM', speaker: 'Marshall Lee, Human Numbers', day: 'Mie', desc: 'Gen Z, Millennials, Gen X y Boomers todos en una fuerza laboral. Aprenda como las diferencias generacionales impactan las preferencias de horario, estilos de comunicacion y estrategia de WFM.' },
      { title: 'Be the Best WFM Leader for your Team', speaker: 'Panel: Harris, Hovasse, Davis', day: 'Mar', desc: 'Que hace a un gran lider de WFM? Panel de lideres experimentados comparten sus filosofias sobre desarrollo de equipos, gestion de interesados y construccion de organizaciones de WFM de alto rendimiento.' },
      { title: 'How to Advance Your Career in WFM', speaker: 'Panel: Rhodes, McFatridge, Morrell', day: 'Mie', desc: 'La trayectoria profesional en WFM no siempre es obvia. Escuche a lideres que han navegado diversas trayectorias profesionales y aprenda estrategias para avanzar en su carrera de WFM.' },
      { title: 'On the Tightrope: Balancing Service Goals With Employee Development', speaker: 'Panel: Adderley, Persico, Graczyk', day: 'Mie', desc: 'La tension entre alcanzar objetivos de servicio e invertir en el crecimiento de los empleados es real. Panel de discusion sobre estrategias practicas para caminar exitosamente por esta cuerda floja.' },
      { title: 'Embracing Change', speaker: 'Jason Hilliard, Petsafe', day: 'Mie', desc: 'El cambio es la unica constante en WFM. Jason Hilliard de Petsafe comparte una perspectiva personal y practica sobre abrazar el cambio en lugar de resistirlo.' },
      { title: "Hey \u2014 We're Part of the Team, Too!", speaker: 'Todd Hixson, Personify Health', day: 'Mie', desc: 'Los equipos de WFM a menudo se sienten como extraños en sus propias organizaciones. Una charla sincera sobre construir pertenencia, visibilidad y respeto para la funcion de WFM.' },
      { title: 'Seasons of Change: Lessons Learned from Changes in Systems', speaker: 'Panel: Davis, Marcella, Taylor', day: 'Mie', desc: 'Las migraciones de sistemas estan entre los eventos mas disruptivos en WFM. El panel comparte lecciones de cambios de sistemas — que salio bien, que salio mal y que harian diferente.' },
    ],
  },
];

const levelLabels = { 1: 'Tradicional', 2: 'Aplicado', 3: 'Avanzado', 4: 'Emergente' };
const days = ['Todos', 'Lun', 'Mar', 'Mie'];
const dayLabels = { Lun: 'Lunes, 27 de abril', Mar: 'Martes, 28 de abril', Mie: 'Miercoles, 29 de abril' };

function SessionModal({ session, category, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#13151F',
          border: `1px solid ${category.accent}44`,
          borderRadius: 8,
          maxWidth: 560,
          width: '100%',
          maxHeight: '80vh',
          overflow: 'auto',
          padding: '32px',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            color: '#666',
            fontSize: 18,
            cursor: 'pointer',
            padding: 4,
            lineHeight: 1,
          }}
          aria-label="Cerrar"
        >
          &times;
        </button>

        {/* Category + Level badges */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          <span
            className="mono"
            style={{
              fontSize: 10,
              padding: '3px 10px',
              background: category.accent + '22',
              border: `1px solid ${category.accent}44`,
              borderRadius: 2,
              color: category.accent,
              letterSpacing: '0.1em',
            }}
          >
            {category.icon} {category.label}
          </span>
          <span
            className="mono"
            style={{
              fontSize: 10,
              padding: '3px 10px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 2,
              color: '#888',
              letterSpacing: '0.1em',
            }}
          >
            L{category.level} &middot; {levelLabels[category.level]}
          </span>
        </div>

        {/* Title */}
        <h2 style={{
          fontSize: 20,
          fontWeight: 'normal',
          color: session.highlight ? '#C9A227' : '#F0EBE0',
          lineHeight: 1.3,
          marginBottom: 16,
          paddingRight: 24,
        }}>
          {session.title}
        </h2>

        {/* Speaker + Day */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: 12, color: category.accent }}>
            {session.speaker}
          </span>
          <span className="mono" style={{ fontSize: 11, color: '#666' }}>
            {dayLabels[session.day] || session.day}
          </span>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />

        {/* Description */}
        <p style={{
          fontSize: 14,
          color: '#BBB',
          lineHeight: 1.7,
          marginBottom: session.link ? 24 : 0,
        }}>
          {session.desc}
        </p>

        {/* Link to full session page (only for Ted's session) */}
        {session.link && (
          <Link
            to={session.link}
            onClick={onClose}
            className="ghost-btn"
            style={{ fontSize: 11 }}
          >
            Ver Sesion Completa &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}

export default function Agenda() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [modalSession, setModalSession] = useState(null);
  const [modalCategory, setModalCategory] = useState(null);
  const [dayFilter, setDayFilter] = useState('Todos');

  const totalSessions = categories.reduce((sum, c) => sum + c.sessions.length, 0);

  const openModal = (session, category) => {
    setModalSession(session);
    setModalCategory(category);
  };

  const closeModal = () => {
    setModalSession(null);
    setModalCategory(null);
  };

  return (
    <div>
      {/* Modal */}
      {modalSession && modalCategory && (
        <SessionModal
          session={modalSession}
          category={modalCategory}
          onClose={closeModal}
        />
      )}

      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '36px 40px 28px',
        background: 'linear-gradient(180deg, #13151F 0%, #0F1117 100%)',
      }}>
        <div className="container" style={{ padding: 0 }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
          }}>
            <div>
              <div className="mono" style={{
                fontSize: 11,
                letterSpacing: '0.2em',
                color: '#888',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}>
                Conferencia Anual SWPP &middot; 27&ndash;29 de abril, 2026
              </div>
              <h1 style={{
                margin: 0,
                fontSize: 28,
                fontWeight: 'normal',
                color: '#F0EBE0',
                letterSpacing: '-0.5px',
              }}>
                Matriz de Categorias de Sesiones
              </h1>
              <div className="mono" style={{ fontSize: 13, color: '#777', marginTop: 6 }}>
                {totalSessions} sesiones &middot; 6 categorias &middot; Espectro Tradicional &rarr; IA/ML
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {days.map(d => (
                <button
                  key={d}
                  onClick={() => setDayFilter(d)}
                  className="mono"
                  style={{
                    padding: '4px 14px',
                    fontSize: 11,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    borderRadius: 2,
                    background: dayFilter === d ? 'rgba(201,162,39,0.13)' : 'transparent',
                    border: `1px solid ${dayFilter === d ? '#C9A227' : 'rgba(255,255,255,0.12)'}`,
                    color: dayFilter === d ? '#C9A227' : '#888',
                    cursor: 'pointer',
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        padding: '32px 40px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 20,
        maxWidth: 1280,
        margin: '0 auto',
      }}>
        {categories.map(cat => {
          const filteredSessions = dayFilter === 'Todos'
            ? cat.sessions
            : cat.sessions.filter(s => s.day === dayFilter);
          if (filteredSessions.length === 0) return null;
          const isActive = activeCategory === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(isActive ? null : cat.id)}
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${cat.color}22 0%, ${cat.color}11 100%)`
                  : 'rgba(255,255,255,0.02)',
                border: `1px solid ${isActive ? cat.accent + '55' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 6,
                padding: '20px 22px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: 14,
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: cat.accent, fontSize: 14 }}>{cat.icon}</span>
                    <span style={{ fontSize: 16, fontWeight: 'bold', color: '#F0EBE0' }}>
                      {cat.label}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: '#888', marginTop: 3 }}>
                    {cat.sublabel}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    className="mono"
                    style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: 2,
                      background: cat.accent + '22',
                      border: `1px solid ${cat.accent}44`,
                      fontSize: 10,
                      color: cat.accent,
                      letterSpacing: '0.1em',
                      marginBottom: 4,
                    }}
                  >
                    L{cat.level} &middot; {levelLabels[cat.level]}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: '#666' }}>
                    {filteredSessions.length} sesiones
                  </div>
                </div>
              </div>

              {/* Level bar */}
              <div style={{
                height: 3,
                background: 'rgba(255,255,255,0.07)',
                borderRadius: 2,
                marginBottom: 16,
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${(cat.level / 4) * 100}%`,
                  background: `linear-gradient(90deg, ${cat.color}, ${cat.accent})`,
                  borderRadius: 2,
                }} />
              </div>

              {/* Sessions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {filteredSessions.map((s, i) => (
                  <div
                    key={i}
                    onClick={e => {
                      e.stopPropagation();
                      openModal(s, cat);
                    }}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 3,
                      background: s.highlight
                        ? 'rgba(201,162,39,0.1)'
                        : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${
                        s.highlight
                          ? 'rgba(201,162,39,0.3)'
                          : 'rgba(255,255,255,0.05)'
                      }`,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseOver={e => {
                      if (!s.highlight) {
                        e.currentTarget.style.background = cat.accent + '12';
                        e.currentTarget.style.borderColor = cat.accent + '33';
                      }
                    }}
                    onMouseOut={e => {
                      if (!s.highlight) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                      }
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}>
                      <div style={{
                        fontSize: 11.5,
                        color: s.highlight ? '#C9A227' : '#CCC',
                        lineHeight: 1.4,
                        fontWeight: s.highlight ? 'bold' : 'normal',
                      }}>
                        {s.title}
                      </div>
                      <span className="mono" style={{
                        fontSize: 9,
                        color: '#555',
                        flexShrink: 0,
                        marginTop: 2,
                      }}>
                        {s.day}
                      </span>
                    </div>
                    <div style={{
                      marginTop: 4,
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                    }}>
                      <span className="mono" style={{ fontSize: 10, color: '#666' }}>
                        {s.speaker}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Build My Agenda CTA */}
      <div style={{
        maxWidth: 1280, margin: '0 auto', padding: '24px 40px',
        display: 'flex', justifyContent: 'center',
      }}>
        <Link to="/planner" style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '16px 28px',
          background: 'rgba(201,162,39,0.06)', border: '1px solid rgba(201,162,39,0.2)',
          borderRadius: 6, textDecoration: 'none', transition: 'all 0.2s',
        }}>
          <span style={{
            width: 28, height: 28, borderRadius: '50%',
            background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, color: '#C9A227',
          }}>W</span>
          <div>
            <div style={{ fontSize: 14, color: '#F0EBE0' }}>Crea Tu Agenda</div>
            <div className="mono" style={{ fontSize: 10, color: '#888' }}>
              Creador de agenda personal con IA
            </div>
          </div>
          <span style={{ color: '#C9A227', marginLeft: 8 }}>&rarr;</span>
        </Link>
      </div>

      {/* Footnote */}
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 40px 48px',
      }}>
        <div className="mono" style={{
          fontSize: 10,
          color: '#555',
          lineHeight: 1.6,
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 16,
        }}>
          * La categorizacion de sesiones y asignacion de niveles fueron generadas por herramientas de IA agentica construidas en{' '}
          <a href="https://wfmlabs.com" target="_blank" rel="noopener noreferrer" style={{ color: '#C9A227' }}>
            WFM Labs
          </a>
          . Esta no es una clasificacion oficial de SWPP.
        </div>
      </div>
    </div>
  );
}
