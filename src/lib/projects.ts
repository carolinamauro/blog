export type ProjectStatus = "En progreso" | "Iterando" | "Completado" | "Pausado";

export interface ProjectSection {
  title: string;
  content: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  stack: string[];
  highlights: string[];
  sections: ProjectSection[];
  links?: { label: string; href: string }[];
  period: string;
  context?: string;
}

export const projects: Project[] = [
  {
    slug: "la-fabrica",
    title: "La Fábrica",
    tagline: "La app de entrenamiento de mi gimnasio, en el celu.",
    description:
      "Web app móvil (instalable como PWA) donde los atletas ven su plan de entrenamiento y registran sus rutinas. El coach mantiene los planes en Google Sheets y la app los lee desde ahí.",
    status: "En progreso",
    progress: 80,
    period: "2026 – actualidad",
    stack: [
      "Next.js",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "Google Sheets API",
      "PWA",
    ],
    highlights: [
      "Login con Google: solo entran los emails marcados ACTIVO en la hoja ATLETAS",
      "Plan del día por bloques, con videos de ejercicios y notas",
      "Timer de entrenamiento: AMRAP, EMOM, For Time, Tabata y Series",
      "Registro de carga y repeticiones por serie, escrito de vuelta en las hojas",
      "Historial con mejor carga y 1RM estimado por ejercicio",
      "Logros: rachas, insignias y objetivos personales",
    ],
    sections: [
      {
        title: "El problema",
        content:
          "Todos los alumnos del coach veían su planificación en un Excel, y eso hacía muy difícil leerla con claridad: los ejercicios, las series y los descansos quedaban perdidos entre celdas. El coach ya tenía todos esos Excels integrados en una planilla master desde la que modifica cada planificación, así que el desafío era mejorar la experiencia del alumno sin cambiarle su forma de trabajar.",
      },
      {
        title: "La solución",
        content:
          "Cuando el alumno ingresa a La Fábrica con el mail asociado a su planilla, la app carga esa planilla y se la muestra en un formato mucho más lindo, con mejor seguimiento que un Excel. El coach sigue editando como siempre y no hace falta trabajo extra por fuera. La idea es que esto escale hasta ser una aplicación donde el coach edite las planificaciones desde un panel dentro del sistema y Excel quede fuera de todo el proceso.",
      },
      {
        title: "Qué es",
        content:
          "Cada atleta inicia sesión con Google y ve el plan del día: bloques, ejercicios, series y descansos. Puede deslizar entre días y semanas, mirar los videos de cada ejercicio y guardar notas. El coach sigue trabajando en Google Sheets, como siempre, y la app lee esos planes. Los atletas con plan personalizado además tienen una pestaña de CrossFit, armada a partir de una hoja compartida.",
      },
      {
        title: "Qué construí",
        content:
          "Armé la base con Next.js y login con Firebase: una sesión del lado del servidor lee y escribe las hojas a través de una cuenta de servicio de Google, y la app se puede instalar en la pantalla de inicio del celular. Después sumé el timer de entrenamiento (se puede saltar entre bloques, queda anclado abajo mientras corre y pasa a pantalla completa en horizontal), el registro por serie (cada serie se tilda y se guarda sola, las repeticiones de la primera completan las demás y se puede destildar), un historial con gráfico y detalle diario, y una calculadora de cargas que da el peso a usar según el RM del atleta y el porcentaje del plan.",
      },
      {
        title: "Logros e historial",
        content:
          "Las rachas, las insignias, los objetivos personales y una animación de celebración se guardan en Firestore. También se guardan ahí los levantamientos y resultados de WOD del plan de CrossFit compartido. Si no se configura Firestore, la app sigue funcionando: las rachas y los PRs se calculan a partir de las hojas, pero no se pueden guardar objetivos ni registrar días de CrossFit.",
      },
      {
        title: "Detalles de experiencia",
        content:
          "Pull-to-refresh, bottom sheets que se arrastran, todos los días cargados de una sola vez para que cambiar de día sea instantáneo, y un tema de gimnasio con modo oscuro. El calentamiento queda fuera del progreso del día.",
      },
      {
        title: "Un alumno nuevo, otro idioma",
        content:
          "Surgió un problema nuevo: empezó un alumno chino y los ejercicios estaban solo en español. Para resolverlo armé una lista de traducciones de ejercicios que la app usa para mostrárselos en su idioma. Evalué integrar un traductor automático con Firebase, pero eso generaría un costo que por ahora queremos evitar, así que lo dejo como opción para más adelante.",
      },
      {
        title: "Qué falta",
        content:
          "Estoy sumando un glosario para buscar ejercicios y términos del entrenamiento, que todavía no está terminado.",
      },
    ],
    links: [
      { label: "Probar demo", href: "https://la-fabrica-ruddy.vercel.app/login" },
      { label: "GitHub", href: "https://github.com/carolinamauro/la-fabrica" },
    ],
  },
  {
    slug: "blog",
    title: "Blog personal y portfolio",
    tagline: "Este mismo sitio — mi espacio en internet.",
    description:
      "Portfolio y blog técnico para documentar aprendizaje, stack y proyectos.",
    status: "En progreso",
    progress: 65,
    period: "2025 – actualidad",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    highlights: [
      "Blog con categorías y filtros",
      "Buscador rápido y tema claro/oscuro",
      "Timeline profesional interactiva",
      "Diseño inspirado en el tenis, con mini juego incluido",
      "Posts en MDX con frontmatter",
    ],
    sections: [
      {
        title: "Por qué lo hice",
        content:
          "Quería un lugar propio donde documentar lo que aprendo, mostrar mis proyectos y tener una presencia profesional real. La mayoría de los portfolios que veía eran o muy genéricos o muy aburridos, así que decidí hacer uno que refleje cómo pienso y qué me gusta.",
      },
      {
        title: "Decisiones técnicas",
        content:
          "Elegí Next.js por el App Router y el soporte nativo de MDX para el blog. Tailwind para el CSS porque me permite iterar muy rápido en el diseño. El diseño está inspirado en el tenis: las animaciones usan Motion y CSS, y el mini juego está hecho con Canvas API.",
      },
      {
        title: "Qué falta",
        content:
          "Quiero mejorar el SEO con metadatos dinámicos por post y eventualmente agregar una sección de notas cortas (TILs). También quiero seguir refinando el diseño.",
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/carolinamauro/blog" },
    ],
  },
  {
    slug: "garrahan",
    title: "Sistema de Prescripción Oncológica",
    tagline: "Automatizando recetas médicas en el Hospital Garrahan.",
    description:
      "Plataforma web para prescripción pediátrica oncológica con cálculo automático de dosis y trazabilidad de medicamentos.",
    status: "Completado",
    progress: 100,
    period: "2024 – 2025",
    context: "Trabajo Profesional · FIUBA · Hospital Garrahan",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "OracleDB",
      "HL7 FHIR",
      "Docker",
      "JWT",
    ],
    highlights: [
      "Cálculo automático de dosis por peso y superficie corporal",
      "Generación de recetas en PDF (múltiples formatos: obra social, banco)",
      "Sistema de alertas cuando se aproxima el vencimiento de una receta",
      "Integración con el hospital vía HL7 FHIR",
      "Arquitectura distribuida con contenedores Docker",
      "Autenticación JWT con roles (médico / administrador)",
    ],
    sections: [
      {
        title: "El problema",
        content:
          "Los médicos oncólogos del Hospital Garrahan dedican una parte significativa de su día a calcular manualmente dosis de medicación para pacientes pediátricos y completar recetas en papel. Este proceso es tedioso, propenso a errores de cálculo, y no tiene ningún mecanismo que recuerde al médico cuándo emitir la próxima receta. El resultado: riesgo de interrupciones en tratamientos críticos y carga administrativa que podría estar automatizada.",
      },
      {
        title: "La solución",
        content:
          "Desarrollamos una aplicación web que automatiza el flujo completo de prescripción. El médico ingresa al sistema (autenticado desde el portal institucional La Lunita), selecciona un paciente, y el sistema le muestra el protocolo oncológico asignado, el ciclo actual y la medicación correspondiente. Con un clic genera la receta, el sistema calcula las dosis automáticamente basándose en el peso y la superficie corporal del paciente, selecciona las presentaciones disponibles, y exporta el documento en PDF listo para firmar.",
      },
      {
        title: "Arquitectura",
        content:
          "El sistema tiene tres capas bien separadas: la Web App (Next.js + React) que funciona como interfaz de usuario, la API App (Node.js + Express) que concentra toda la lógica de negocio, y la Base de Datos (OracleDB) como repositorio único. Todo desplegado en contenedores Docker independientes. La comunicación con el sistema del hospital se hace vía HL7 FHIR, usando endpoints tipo GET /fhir/Patient/:id para obtener datos clínicos del paciente en tiempo real.",
      },
      {
        title: "Mi rol",
        content:
          "Fui responsable del desarrollo frontend. Diseñé e implementé la interfaz de usuario en Next.js y React, desde el panel de pacientes hasta el flujo completo de generación de recetas. Trabajé en coordinación permanente con el equipo médico del Garrahan para validar que la UI reflejara correctamente los flujos clínicos reales. También participé en el diseño del modelo de datos y en la integración con el backend.",
      },
      {
        title: "Desafíos técnicos",
        content:
          "El mayor desafío fue mapear correctamente los protocolos oncológicos, que son esquemas muy complejos con ramificaciones según la respuesta del paciente. Tuvimos que diseñar un modelo de datos que representara ciclos, regímenes y ramificaciones de forma flexible. También fue complejo definir el protocolo de integración con el sistema del hospital (on-premise, sin acceso directo) — lo resolvimos especificando claramente los contratos de API e implementando un mock FHIR para desarrollo.",
      },
      {
        title: "Trabajos futuros",
        content:
          "El sistema fue entregado como Etapa 1 (prescripción automatizada). Las próximas etapas planificadas son: Etapa 2 — traducir la receta en un plan visual de aplicación de tratamiento (qué medicamentos, en qué fechas, en qué dosis), y Etapa 3 — sistema de control de stock y trazabilidad de medicamentos oncológicos que compare lo prescripto con lo efectivamente entregado.",
      },
    ],
    links: [
      {
        label: "Frontend (GitHub)",
        href: "https://github.com/carolinamauro/garrahan-prescription-system",
      },
      {
        label: "Backend (GitHub)",
        href: "https://github.com/ttomasbenitez/API-Garrahan",
      },
      {
        label: "Demo (video)",
        href: "https://drive.google.com/file/d/1Pln_Afht8X4Xx04berK-FVv96-DyzhVv/view?usp=sharing",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
