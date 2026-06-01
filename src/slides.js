import { LuSparkles, LuListTree, LuPlug, LuCalendarClock, LuShare2, LuMic, LuPuzzle } from 'react-icons/lu'

const PRESENTATION = 'Skills en claude.ai'

const QUE_ES_UNA_SKILL_ACCENT = '#5FC9C0'
const CONECTORES_ACCENT = '#5FC9C0'
const CALENDAR_ACCENT = '#FF8A8A'
const MI_PRIMERA_SKILL_ACCENT = '#FFC95C'

const figSkill = (name) =>
  new URL(`../figures/1. Qué es una skill/${name}`, import.meta.url).href

const figMiPrimeraSkill = (name) =>
  new URL(`../figures/2. Hagamos una skill/2.1 Mi primera skill/${name}`, import.meta.url).href

const figConector = (name) =>
  new URL(`../figures/2. Hagamos una skill/2.2 Skill con conectores/${name}`, import.meta.url).href

const figClickup = (name) =>
  new URL(`../figures/3. Ejemplos de skills avanzadas: calendar organizer/3.1 Registrando en ClickUp los tiempos de la semana/${name}`, import.meta.url).href

const figCalendar = (name) =>
  new URL(`../figures/3. Ejemplos de skills avanzadas: calendar organizer/3.2 Organizando mi tiempo automáticamente/${name}`, import.meta.url).href

const figCompartir = (name) =>
  new URL(`../figures/4. Compartamos skills/${name}`, import.meta.url).href

const COMPARTIR_ACCENT = '#5FC9C0'

const PROMPT_SEGMENTS = [
  { text: 'Organiza los emails de la bandeja de INBOX de forma descendente en fecha, recibidos esta semana, ' },
  {
    id: 'format',
    text: 'en una tabla con las columnas:\n* Estado: leído/no leído\n* Fecha y día de la semana\n* Asunto\n* Resumen generado por ti\n* Importancia.',
  },
  { text: '\n\n' },
  {
    id: 'importance',
    text: 'La importancia la dividiremos en 3:\n* Importante: Emails enviados por entidades financieras, que contengan fecha límite, o frases que den señales de urgencia.\n* Moderado: Emails que han sido enviados por personas, no de forma automática.\n* No importante: Emails que no entren en las anteriores categorías.',
  },
  { text: '\n\n' },
  {
    id: 'scope',
    text: 'Omite emails de:\n* Teams\n* ClickUp\n* Github (exceptuando PRs)\nConsidera "esta semana" como los emails de los últimos 8 días.',
  },
]

export const slides = [
  {
    id: 'portada',
    kind: 'cover',
    presentation: PRESENTATION,
    section: 'Portada',
    accent: '#5FC9C0',
    logo: LuSparkles,
    subtitle: 'Tu forma de hacer las cosas, encapsulada y reutilizable.',
    author: 'Luis D. Díaz · Celerix',
    date: '2026',
  },
  {
    id: 'indice',
    presentation: PRESENTATION,
    section: 'Índice',
    accent: '#5FC9C0',
    logo: LuListTree,
    number: 1,
    title: 'Índice',
    outline: [
      { n: '1', label: 'Qué es una skill' },
      {
        n: '2',
        label: 'Hagamos una skill',
        children: [
          { n: '2.1', label: 'Mi primera skill' },
          { n: '2.2', label: 'Skill con conectores' },
        ],
      },
      {
        n: '3',
        label: 'Ejemplos de skills avanzadas: calendar organizer',
        children: [
          { n: '3.1', label: 'Registrando en ClickUp los tiempos de la semana' },
          { n: '3.2', label: 'Organizando mi tiempo automáticamente' },
        ],
      },
      { n: '4', label: 'Compartamos skills' },
    ],
  },
  {
    id: 'que-es-una-skill-opener',
    presentation: PRESENTATION,
    section: 'Qué es una skill',
    topic: 'que-es-una-skill',
    accent: QUE_ES_UNA_SKILL_ACCENT,
    logo: LuPuzzle,
    number: 2,
    sectionOpener: true,
  },
  {
    id: 'que-es-una-skill-definicion',
    presentation: PRESENTATION,
    section: 'Qué es una skill',
    topic: 'que-es-una-skill',
    accent: QUE_ES_UNA_SKILL_ACCENT,
    logo: LuPuzzle,
    number: 3,
    title: 'Definición de skill y clasificación',
    body: 'Una skill es una forma de contextualizar a la IA en procesos puntuales.',
    figures: [
      {
        src: figSkill('001.png'),
        caption: 'Representación de una skill como cápsula de contexto para la IA.',
        source: {
          label: 'Towards AI',
          href: 'https://pub.towardsai.net/claude-code-how-to-build-evaluate-and-tune-ai-agent-skills-34afa808d1c9',
        },
        large: true,
      },
    ],
  },
  {
    id: 'que-es-un-prompt',
    presentation: PRESENTATION,
    section: 'Qué es una skill',
    topic: 'que-es-una-skill',
    accent: QUE_ES_UNA_SKILL_ACCENT,
    logo: LuPuzzle,
    number: 4,
    title: '¿Qué es un prompt?',
    body: 'Un prompt es una instrucción, pregunta o un texto que se utiliza para interactuar con sistemas de inteligencia artificial. Podríamos decir que es como un comando, con el que vas a pedirle a este sistema que realice una tarea concreta.',
    bodySource: {
      label: 'Xataka',
      href: 'https://www.xataka.com/basics/que-prompt-que-importantes-para-usar-inteligencia-artificial',
    },
  },
  {
    id: 'mi-primera-skill-opener',
    presentation: PRESENTATION,
    section: 'Mi primera skill',
    topic: 'mi-primera-skill',
    accent: MI_PRIMERA_SKILL_ACCENT,
    logo: LuMic,
    number: 5,
    sectionOpener: true,
  },
  {
    id: 'mi-primera-skill-prompt',
    presentation: PRESENTATION,
    section: 'Mi primera skill',
    topic: 'mi-primera-skill',
    accent: MI_PRIMERA_SKILL_ACCENT,
    logo: LuMic,
    number: 6,
    title: 'El prompt',
    split: {
      prompt: `A continuación, te pasare la transcripción automática generada con IA de una reunión de Teams. Esta transcripción contiene errores, dado que no es 100% precisa a la hora de transcribir. Sin embargo, debes inferir lo que se está transmitiendo.\nTu objetivo es:\n1. Identificar si en algún momento se ha entregado una asignación.\n2. Mostrarme en una tabla: Persona encargada(obligatorio), Descripción de la asignación (obligatorio), Fecha de la asignación (obligatorio), Fragmento fuente(opcional).\n¿Qué es una asignación?: Es una tarea que se propone hacer para continuar con el proyecto.`,
      figure: {
        src: figMiPrimeraSkill('001.png'),
        caption: 'Resultado — tabla de asignaciones extraídas de la transcripción.',
      },
    },
  },
  {
    id: 'mi-primera-skill-crear',
    presentation: PRESENTATION,
    section: 'Mi primera skill',
    topic: 'mi-primera-skill',
    accent: MI_PRIMERA_SKILL_ACCENT,
    logo: LuMic,
    number: 7,
    title: 'Creando la skill',
    stackedPrompt: {
      prompt: 'Crea una skill para que pueda hacer este proceso nuevamente.',
      figure: {
        src: figMiPrimeraSkill('002.png'),
        caption: 'La skill meeting-assignments-extractor creada y lista para usar.',
      },
    },
  },
  {
    id: 'conectores-opener',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 8,
    sectionOpener: true,
  },
  {
    id: 'conectores-que-es',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 9,
    title: '¿Qué es un conector?',
    body: 'Un conector le da a Claude acceso a servicios externos — Gmail, Calendar, ClickUp — para leer y actuar sobre tus datos sin salir del chat. Un conector permite que Claude acceda a estos servicios y pueda realizar acciones sobre ellos.',
  },
  {
    id: 'conectores-como-agregar',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 10,
    title: '¿Cómo agregar un conector?',
    skipTo: 'conectores-prompt',
    figures: [
      {
        src: figConector('001-personalizar.png'),
        caption: 'Paso 1 — En claude.ai, abre tu menú y entrá a Personalizar.',
      },
      {
        src: figConector('002-conectores.png'),
        caption: 'Paso 2 — Dentro de Personalizar, abre la sección Conectores.',
      },
    ],
  },
  {
    id: 'conectores-como-agregar-2',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 11,
    title: '¿Cómo agregar un conector?',
    figures: [
      {
        src: figConector('003-agregar-conector.png'),
        caption: 'Paso 3 — Toca Agregar conector para sumar uno nuevo.',
      },
      {
        src: figConector('004-busqueda de conectores.png'),
        caption: 'Paso 4 — Busca el conector (Gmail, Calendar, ClickUp…) y conectalo.',
      },
    ],
  },
  {
    id: 'conectores-ciclo',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 12,
    title: 'El ciclo de frustración',
    cycle: {
      caption: 'Un prompt ambiguo genera respuestas genéricas, que generan frustración, que genera otro prompt ambiguo. El ciclo no se rompe solo.',
    },
  },
  {
    id: 'conectores-prompt',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 13,
    title: 'Eliminemos la ambigüedad',
    dissection: {
      columns: [
        {
          head: 'Dime',
          post: 'qué',
          body: '¿Qué es «decir»? ¿Quieres un resumen, solo el asunto o todo el correo? ¿Algún formato específico para mostrarlo?',
        },
        {
          head: 'correos importantes',
          body: '¿Qué es «importante»? ¿Con qué criterios algo es —o deja de ser— importante?',
        },
        {
          head: 'recibí esta semana',
          post: '.',
          body: '¿«Recibir» incluye inbox y spam, o excluyo alguna bandeja? ¿Desde cuándo empieza la semana: lunes, domingo, 8 días atrás?',
        },
      ],
    },
  },
  {
    id: 'conectores-resultado-ambiguo',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 14,
    title: 'El resultado con el prompt ambiguo',
    figures: [
      {
        src: figConector('005-resultado con prompt ambiguo.png'),
        caption: 'Resultado al usar el prompt ambiguo — la respuesta es genérica.',
      },
      {
        src: figConector('005.2-resultado2.png'),
        caption: 'Continuación del resultado con prompt ambiguo.',
      },
      {
        src: figConector('005.3-resultado3.png'),
        caption: 'Cierre del resultado con prompt ambiguo.',
      },
    ],
  },
  {
    id: 'conectores-skill',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 15,
    title: 'El prompt con menos ambigüedad',
    promptDissection: {
      segments: PROMPT_SEGMENTS,
      words: [
        { text: 'Dime', targetId: 'format' },
        { text: 'qué', muted: true },
        { text: 'correos importantes', targetId: 'importance' },
        { text: 'recibí esta semana', targetId: 'scope', post: '.' },
      ],
    },
  },
  {
    id: 'conectores-resultado-menos-ambiguo',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 16,
    title: 'El resultado con el prompt mejorado',
    figures: [
      {
        src: figConector('006-resultado con prompt menos ambiguo.png'),
        caption: 'Resultado al usar el prompt con menos ambigüedad — la respuesta es clara, estructurada y accionable.',
      },
      {
        src: figConector('006.2-resultados 2.png'),
        caption: 'Continuación del resultado con prompt mejorado.',
      },
      {
        src: figConector('006.3-resultados 3.png'),
        caption: 'Cierre del resultado con prompt mejorado.',
      },
    ],
  },
  {
    id: 'conectores-consolidando-skill',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 17,
    title: 'Consolidando como skill',
    promptDissection: {
      segments: [
        { text: 'Crea una skill para realizar este proceso siempre de la misma manera: mostrar el mismo formato y evaluar bajo los mismos criterios expuestos anteriormente. Se llamará: revisor-de-emails' },
      ],
      noHighlight: true,
    },
  },
  {
    id: 'conectores-resultado-skill',
    presentation: PRESENTATION,
    section: 'Skill con conectores',
    topic: 'conectores',
    accent: CONECTORES_ACCENT,
    logo: LuPlug,
    number: 18,
    title: 'Resultado corriendo la skill',
    figures: [
      {
        src: figConector('007.1-resultados con skill.png'),
        caption: 'Resultado al correr la skill revisor-de-emails — chat 1',
      },
      {
        src: figConector('007.2.png'),
        caption: 'Resultado al correr la skill revisor-de-emails — chat 2',
      },
      {
        src: figConector('007.3.png'),
        caption: 'Resultado al correr la skill revisor-de-emails — chat 3',
      },
    ],
  },
  {
    id: 'calendar-opener',
    presentation: PRESENTATION,
    section: 'Registrando en ClickUp los tiempos de la semana',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 19,
    sectionOpener: true,
  },
  {
    id: 'calendar-escenario',
    presentation: PRESENTATION,
    section: 'Registrando en ClickUp los tiempos de la semana',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 20,
    title: 'Registro de tiempos desde el calendario.',
    body: 'Hemos estado trabajando en las tareas asignadas, y tenemos el reflejo en el calendario. Sin embargo, requerimos registrar los tiempos y esto es un proceso manual.',
  },
  {
    id: 'calendar-tasks-antes',
    presentation: PRESENTATION,
    section: 'Registrando en ClickUp los tiempos de la semana',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 21,
    title: 'Los proyectos activos, antes de registrar',
    figures: [
      {
        src: figClickup('001-tasks proyecto 1 - antes de.png'),
        caption: 'Proyecto 1 «CX – Monitoreo de Correos Electrónicos» — 3 tareas en DOING con duración estimada (1h, 4h, 5h), pero el tiempo registrado sigue vacío.',
      },
      {
        src: figClickup('002-tasks proyecto 2 -antes de.png'),
        caption: 'Proyecto 2 «CX – Estandarización Soluciones GenAI» — 2 tareas en DOING estimadas (5h, 2h), también sin tiempo registrado.',
      },
    ],
  },
  {
    id: 'clickup-calendario-trabajado',
    presentation: PRESENTATION,
    section: 'Registrando en ClickUp los tiempos de la semana',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 22,
    title: 'Lo que se trabajó en la semana',
    figures: [
      {
        src: figClickup('003-calendario.png'),
        caption: 'El calendario de lo que efectivamente se trabajó durante la semana — la fuente real de horas que vamos a registrar en ClickUp.',
      },
    ],
  },
  {
    id: 'clickup-tiempos-asignados',
    presentation: PRESENTATION,
    section: 'Registrando en ClickUp los tiempos de la semana',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 23,
    title: 'Tiempos asignados automáticamente',
    promptDissection: {
      segments: [
        {
          text: '/calendar-organizer Registra los tiempos de los proyectos 1 y 2 que se ven reflejados en clickup de la semana del 25 al 29 de mayo. Si el tiempo registrado con la duración estimada, primero registra los tiempos y luego cambia el estado de "doing" a "done".',
        },
      ],
      noHighlight: true,
    },
    figures: [
      {
        src: figClickup('004.png'),
        caption: 'La skill registra automáticamente los tiempos trabajados en las tareas del Proyecto 1.',
      },
      {
        src: figClickup('005.png'),
        caption: 'Lo mismo para el Proyecto 2 — cada tarea queda con su tiempo registrado, sin cargarlo a mano.',
      },
    ],
  },
  {
    id: 'calendar-actual',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 24,
    sectionOpener: true,
  },
  {
    id: 'organizar-tasks',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 25,
    title: 'Las tasks que tenemos',
    body: 'Estas son las tareas asignadas a mí en los proyectos 3 y 4 de ClickUp — el punto de partida para organizar la semana.',
    figures: [
      {
        src: figCalendar('001-P3.png'),
        caption: 'Proyecto 3 — tareas asignadas a mí, todavía sin agendar.',
      },
      {
        src: figCalendar('002-p4.png'),
        caption: 'Proyecto 4 — tareas asignadas a mí, todavía sin agendar.',
      },
    ],
  },
  {
    id: 'organizar-calendario-antes',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 26,
    title: 'El calendario antes',
    figures: [
      {
        src: figCalendar('003-calendario-antes.png'),
        caption: 'Mi calendario tal como está hoy — semana laboral del 15 al 19 de junio. Bloques de «Universidad» por la tarde, dos «Seguimiento: Estandarización» y un «Grupo primario Analítica», pero las tareas de ClickUp todavía no aparecen agendadas.',
      },
    ],
  },
  {
    id: 'organizar-propuesta',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 27,
    title: 'La propuesta de Claude',
    split: {
      prompt: 'Propon una organización para las tasks asignadas a mí de los proyectos 3 y 4 de clickup en las semana del 15 al 19 de Junio en calendar',
      figure: {
        src: figCalendar('004-propuesta de claude.png'),
        caption: 'La propuesta de Claude — las tareas de los proyectos 3 y 4 agendadas en los huecos libres de la semana.',
      },
    },
  },
  {
    id: 'organizar-resultado',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 28,
    title: 'El resultado',
    figures: [
      {
        src: figCalendar('005-consolidado.png'),
        caption: 'El calendario consolidado — las tareas de los proyectos 3 y 4 ya agendadas en la semana del 15 al 19 de junio.',
      },
    ],
  },
  {
    id: 'organizar-flujo-n8n',
    presentation: PRESENTATION,
    section: 'Organizando mi tiempo automáticamente',
    topic: 'calendar',
    accent: CALENDAR_ACCENT,
    logo: LuCalendarClock,
    number: 29,
    title: 'Flujo n8n',
    figures: [
      {
        src: figCalendar('006-n8n.png'),
        caption: 'Flujo en n8n que orquesta la organización automática del calendario.',
      },
    ],
  },
  {
    id: 'compartir-opener',
    presentation: PRESENTATION,
    section: 'Compartamos skills',
    topic: 'compartir',
    accent: COMPARTIR_ACCENT,
    logo: LuShare2,
    number: 30,
    sectionOpener: true,
  },
  {
    id: 'compartir-donde',
    presentation: PRESENTATION,
    section: 'Compartamos skills',
    topic: 'compartir',
    accent: COMPARTIR_ACCENT,
    logo: LuShare2,
    number: 31,
    title: '¿Dónde están las skills?',
    figures: [
      {
        src: figCompartir('001.png'),
        caption: 'Paso 1 — En claude.ai, abre tu menú y entra a Personalizar.',
      },
      {
        src: figCompartir('002.png'),
        caption: 'Paso 2 — Dentro de Personalizar, selecciona Habilidades.',
      },
    ],
  },
  {
    id: 'compartir-panel',
    presentation: PRESENTATION,
    section: 'Compartamos skills',
    topic: 'compartir',
    accent: COMPARTIR_ACCENT,
    logo: LuShare2,
    number: 32,
    title: 'Skills personales y de la organización',
    figures: [
      {
        src: figCompartir('003.png'),
        caption: 'Panel de Habilidades — tus skills personales arriba, las de la organización abajo. Desde acá puedes explorar, crear o administrar.',
      },
    ],
  },
  {
    id: 'compartir-descargar',
    presentation: PRESENTATION,
    section: 'Compartamos skills',
    topic: 'compartir',
    accent: COMPARTIR_ACCENT,
    logo: LuShare2,
    number: 33,
    title: 'Descargar una skill',
    figures: [
      {
        src: figCompartir('004.png'),
        caption: 'En el detalle de cualquier skill, abre el menú de opciones y elege Descargar — obtendrás el archivo listo para compartir.',
      },
    ],
  },
  {
    id: 'compartir-subir',
    presentation: PRESENTATION,
    section: 'Compartamos skills',
    topic: 'compartir',
    accent: COMPARTIR_ACCENT,
    logo: LuShare2,
    number: 34,
    title: 'Subir una skill',
    figures: [
      {
        src: figCompartir('005.png'),
        caption: 'Para instalar una skill recibida: Crear habilidad → Subir una habilidad. En segundos queda disponible en tu panel.',
      },
    ],
  },
]
