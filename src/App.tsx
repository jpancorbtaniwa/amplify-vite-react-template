import { useMemo, useState } from "react";


type IconProps = React.SVGProps<SVGSVGElement>;

type Proyecto = {
  titulo: string;
  necesidades: string[];
  solucionIA: string;
};

type Area = {
  area: string;
  icon: React.FC<IconProps>;
  color: string;
  proyectos: Proyecto[];
};

const ZapIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TargetIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const BriefcaseIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const DollarSignIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const ChevronRightIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ChevronDownIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const CheckCircleIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertTriangleIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h18.36a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const LightbulbIcon: React.FC<IconProps> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 14c.2-1 .5-2 0-2.8-.5-.8-1.5-1-2-.8-.4.2-.7.6-.8 1-.2.4 0 .9.2 1.3.3.6.8 1 1.4 1.2.6.2 1.2.2 1.8-.1" />
    <path d="M10.74 12.35A6 6 0 0 0 12 21a6 6 0 0 0 1.26-8.65" />
    <path d="M12 12c-3.3 0-6-2.7-6-6 0-3.3 2.7-6 6-6s6 2.7 6 6c0 3.3-2.7 6-6 6z" />
  </svg>
);

const dataInfografia: Area[] = [
  {
    area: "1. Automatización comercial y atención al cliente",
    icon: ZapIcon,
    color: "border-blue-500 bg-blue-50",
    proyectos: [
      {
        titulo: "Atención y captación (Chatbot IA)",
        necesidades: [
          "Leads requieren interacción humana inmediata.",
          "Equipo comercial no puede atender 24/7 consultas básicas.",
          "Costes elevados por atender contactos no cualificados.",
        ],
        solucionIA:
          "Chatbot con IA conversacional (ej: ChatGPT, Dialogflow) para atención natural, precalificación de leads en tiempo real e integración con CRM/Vozitel.",
      },
      {
        titulo: "Venta asistida (Agentes de Voz/Bots)",
        necesidades: [
          "Procesos de confirmación, seguimiento o recordatorio son manuales y repetitivos.",
          "Llamadas salientes no atendidas o sin resultados útiles.",
        ],
        solucionIA:
          "Agentes de voz basados en IA (ej: Cognigy, Talkdesk AI) para llamadas automáticas. Bots de WhatsApp/SMS con IA para resolver dudas frecuentes.",
      },
      {
        titulo: "Ayuda a los Agentes de Ventas (Copiloto)",
        necesidades: [
          "Agentes buscan información y guiones mientras hablan.",
          "Variabilidad en el discurso que afecta la calidad de la venta.",
        ],
        solucionIA:
          "Asistente interno (copiloto) que escucha la conversación, sugiere respuestas/productos y resume/actualiza automáticamente el CRM.",
      },
      {
        titulo: "Routing de las llamadas a agentes",
        necesidades: [
          "Leads se asignan secuencial o aleatoriamente.",
          "No se considera el potencial de conversión ni la especialización del agente.",
        ],
        solucionIA:
          "Sistema de routing predictivo con machine learning para predecir qué agente tiene mayor probabilidad de cerrar la venta.",
      },
      {
        titulo: "Contenido de las llamadas o mensajes (Análisis de Sentimiento)",
        necesidades: [
          "No hay sistema automático para identificar el tono emocional del cliente.",
          "Oportunidades de retención o venta cruzada se pierden.",
        ],
        solucionIA:
          "Algoritmos de speech-to-text y análisis de sentimiento que interpretan lenguaje y tono, alertando o activando respuestas automáticas (ej: ofertas de retención).",
      },
    ],
  },
  {
    area: "2. Marketing digital inteligente",
    icon: TargetIcon,
    color: "border-purple-500 bg-purple-50",
    proyectos: [
      {
        titulo: "Generación de landings y A/B Testing",
        necesidades: [
          "Crear landings consume mucho tiempo y recursos de diseño/copywriting.",
          "Las páginas no siempre se optimizan según el público/canal.",
        ],
        solucionIA:
          "Herramientas generativas (ej: GPT, Mixo, Durable) que crean landings completas automáticamente, incluyendo A/B testing autónomo.",
      },
      {
        titulo: "Copywriting y contenidos digitales",
        necesidades: [
          "Equipo dedica muchas horas a redactar textos repetitivos.",
          "Dificultad para mantener coherencia y volumen de producción.",
        ],
        solucionIA:
          "Modelos de lenguaje (ej: GPT, Jasper, Copy.ai) que generan textos creativos adaptados al público objetivo y tono de marca, capaces de producir múltiples versiones A/B.",
      },
      {
        titulo: "Imágenes y vídeos publicitarios (Generación)",
        necesidades: [
          "Creación de recursos visuales depende de diseñadores externos, con tiempos y costes elevados.",
        ],
        solucionIA:
          "Herramientas (ej: Midjourney, Runway, Sora) que crean imágenes, banners o vídeos según la identidad visual, permitiendo probar múltiples versiones de anuncios.",
      },
      {
        titulo: "Diseño y UX Intelligence",
        necesidades: [
          "Rediseño de landings/formularios basado en intuición o prueba/error.",
          "No se explota completamente el comportamiento de los usuarios.",
        ],
        solucionIA:
          "Algoritmos de UX Intelligence que analizan mapas de calor/clics y proponen mejoras automáticas en estructura, colores o distribución.",
      },
      {
        titulo: "Optimización de campañas publicitarias (ROAS)",
        necesidades: [
          "Equipos configuran y optimizan campañas manualmente.",
          "Pérdida de oportunidades por no reaccionar rápido a cambios en el mercado.",
        ],
        solucionIA:
          "Asistentes de marketing IA que proponen estrategias óptimas. Modelos predictivos que redistribuyen presupuesto automáticamente hacia campañas con mejor ROAS.",
      },
      {
        titulo: "Campañas SEO/SEM (Generación de Assets)",
        necesidades: [
          "Requiere análisis constantes de keywords, competencia y calidad de contenido.",
          "Actualización manual de estos factores es lenta.",
        ],
        solucionIA:
          "Algoritmos que analizan tendencias y generan automáticamente keywords, títulos, meta descripciones y textos de anuncios optimizados para SEO/SEM.",
      },
      {
        titulo: "Conversión de leads (Lead Scoring Predictivo)",
        necesidades: [
          "ACCOM recibe miles de leads diarios sin priorización inteligente.",
          "Genera costes de atención innecesarios y pérdida de eficiencia.",
        ],
        solucionIA:
          "Modelo de lead scoring predictivo que asigna una probabilidad de conversión (%) a cada lead, priorizando automáticamente los más valiosos.",
      },
    ],
  },
  {
    area: "3. Automatización de procesos internos",
    icon: BriefcaseIcon,
    color: "border-green-500 bg-green-50",
    proyectos: [
      {
        titulo: "Gestión operativa (Agentes Automatizados)",
        necesidades: [
          "Tareas internas (validar leads, actualizar BBDD, generar informes) se hacen manualmente.",
          "Riesgo de errores humanos y pérdida de tiempo.",
        ],
        solucionIA:
          "Agentes automatizados que leen, interpretan y ejecutan acciones en distintas plataformas, integrables con Zapier, Make o AppSheet.",
      },
      {
        titulo: "Asistentes internos de IA (Copilotos de Productividad)",
        necesidades: [
          "Equipos invierten tiempo en redactar documentos, informes o emails.",
          "Falta una herramienta interna que centralice conocimiento.",
        ],
        solucionIA:
          "Copilotos integrados en Workspace/Notion/CRM que resumen reuniones, redactan propuestas o generan resúmenes automáticos de datos.",
      },
      {
        titulo: "Revisión de sitios web y landings",
        necesidades: [
          "Revisión manual de webs/landings, detectando errores solo tras quejas o caídas en conversión.",
        ],
        solucionIA:
          "Motores de IA que analizan automáticamente cientos de páginas, generando reportes sobre velocidad, SEO, accesibilidad y UX.",
      },
      {
        titulo: "Análisis de competencia en tiempo real",
        necesidades: [
          "Cambios en estrategias digitales de competidores se detectan tarde.",
          "No hay información centralizada para comparar posicionamiento.",
        ],
        solucionIA:
          "Bots automatizados que monitorizan webs, anuncios y redes de competidores. La IA resume y clasifica novedades, detectando tendencias.",
      },
      {
        titulo: "Cumplimiento Normativas (QA/Legal)",
        necesidades: [
          "Contenidos digitales deben cumplir normativas (RGPD, cookies) y estándares de marca.",
          "Revisiones manuales y a veces se omiten.",
        ],
        solucionIA:
          "Modelos que revisan textos, formularios y políticas para asegurar cumplimiento legal y coherencia comunicativa.",
      },
    ],
  },
  {
    area: "4. Análisis de rentabilidad y pricing",
    icon: DollarSignIcon,
    color: "border-red-500 bg-red-50",
    proyectos: [
      {
        titulo: "Coste por adquisición (CPA) predictivo",
        necesidades: [
          "Cálculos de costes por lead/conversión son históricos y no predictivos.",
          "Dificultad para prever cuánto costará captar un cliente futuro.",
        ],
        solucionIA:
          "Modelos predictivos que estiman el CPA esperado para campañas futuras, permitiendo planificar presupuestos con mayor precisión.",
      },
      {
        titulo: "Presupuestos publicitarios (Allocation & Optimization)",
        necesidades: [
          "Presupuestos distribuidos manualmente sin control automático del rendimiento diario.",
          "Sobreinversión en campañas poco rentables.",
        ],
        solucionIA:
          "Algoritmos de reinforcement learning que redistribuyen automáticamente los presupuestos entre campañas según resultados y predicciones, priorizando canales con mejor CPA/ROI.",
      },
      {
        titulo: "Bajas de Clientes (Churn Prediction)",
        necesidades: [
          "No hay alertas que anticipen cuándo un cliente podría darse de baja.",
          "Acciones de retención son reactivas.",
        ],
        solucionIA:
          "Modelos de machine learning que analizan patrones de comportamiento para predecir clientes con alta probabilidad de baja y lanzar acciones de retención personalizadas.",
      },
      {
        titulo: "Dashboards predictivos y 'Next Best Action'",
        necesidades: [
          "Dashboards de Power BI muestran datos descriptivos, pero no recomiendan acciones.",
          "La dirección debe analizar manualmente los resultados.",
        ],
        solucionIA:
          "Integrar modelos de IA en Power BI para analizar patrones, detectar anomalías y recomendar la 'next best action' (ej: 'Aumentar presupuesto en canal X').",
      },
      {
        titulo: "Insights automáticos (Analista Digital)",
        necesidades: [
          "Informes semanales/mensuales se generan manualmente.",
          "Conclusiones dependen del criterio individual, sin consistencia total.",
        ],
        solucionIA:
          "Sistemas de IA generativa conectados a BigQuery/Power BI que leen los datos y redactan automáticamente un resumen explicativo con métricas clave y recomendaciones.",
      },
    ],
  },
];

const themeStyles = {
  blue: {
    border: "#3b82f6",
    light: "#e0f2fe",
    text: "#1d4ed8",
  },
  purple: {
    border: "#a855f7",
    light: "#f3e8ff",
    text: "#7e22ce",
  },
  green: {
    border: "#22c55e",
    light: "#dcfce7",
    text: "#15803d",
  },
  red: {
    border: "#ef4444",
    light: "#fee2e2",
    text: "#b91c1c",
  },
  gray: {
    border: "#9ca3af",
    light: "#f3f4f6",
    text: "#374151",
  },
};

type ThemeKey = keyof typeof themeStyles;

function getThemeKey(color: string): ThemeKey {
  if (color.includes("blue")) return "blue";
  if (color.includes("purple")) return "purple";
  if (color.includes("green")) return "green";
  if (color.includes("red")) return "red";
  return "gray";
}

type ProjectCardProps = {
  proyecto: Proyecto;
  theme: (typeof themeStyles)[ThemeKey];
};

function ProjectCard({ proyecto, theme }: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ChevronIcon = isOpen ? ChevronDownIcon : ChevronRightIcon;

  return (
    <div className="project-card" style={{ borderColor: theme.border }}>
      <button className="project-toggle" onClick={() => setIsOpen(!isOpen)}>
        <span className="project-title">{proyecto.titulo}</span>
        <ChevronIcon className="icon" />
      </button>

      {isOpen && (
        <div className="project-content">
          <div className="project-section">
            <h4 className="project-heading warning">
              <AlertTriangleIcon className="icon" /> Necesidad Actual
            </h4>
            <ul className="needs-list">
              {proyecto.necesidades.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="project-section">
            <h4 className="project-heading idea">
              <LightbulbIcon className="icon" /> Solución IA Propuesta
            </h4>
            <p className="project-text">{proyecto.solucionIA}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [activeArea, setActiveArea] = useState<Area>(dataInfografia[0]);

  const theme = useMemo(() => {
    const key = getThemeKey(activeArea.color);
    return themeStyles[key];
  }, [activeArea.color]);

  return (
    <div className="app-shell">
      <div className="container">
        <header className="hero">
          <h1>Infografía de Proyectos de IA</h1>
          <p>ACCOM: Hoja de ruta para la Transformación Digital</p>
          <div className="source">
            <CheckCircleIcon className="icon" /> Datos extraídos de "Lluvia ideas 2.docx.pdf"
          </div>
        </header>

        <nav className="tabs" aria-label="Áreas de proyectos de IA">
          {dataInfografia.map((area) => {
            const key = getThemeKey(area.color);
            const isActive = area.area === activeArea.area;
            const { border, light, text } = themeStyles[key];

            return (
              <button
                key={area.area}
                className={`tab ${isActive ? "active" : ""}`}
                style={
                  isActive
                    ? { borderColor: border, backgroundColor: light, color: text }
                    : undefined
                }
                onClick={() => setActiveArea(area)}
              >
                <area.icon className="icon" />
                <span>{area.area}</span>
              </button>
            );
          })}
        </nav>

        <section className="area-panel" style={{ borderTopColor: theme.border }}>
          <div className="area-header">
            <div className="area-icon" style={{ backgroundColor: theme.light, color: theme.text }}>
              <activeArea.icon className="icon" />
            </div>
            <h2>{activeArea.area}</h2>
          </div>
          <p className="area-description">
            Proyectos clave para la empresa de Marketing Digital ACCOM, detallando las necesidades y las soluciones específicas de IA para cada proceso.
          </p>

          <div className="projects-grid">
            {activeArea.proyectos.map((proyecto) => (
              <ProjectCard key={proyecto.titulo} proyecto={proyecto} theme={theme} />
            ))}
          </div>
        </section>

        <footer className="footer">
          <p>Infografía generada a partir del análisis de necesidades de IA para ACCOM.</p>
          <p>Financiado por la Unión Europea NextGeneration EU y red.es.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
