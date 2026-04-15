export type RoleId = 1 | 2 | 3;

export interface MockUser {
  id: number;
  name: string;
  surname: string;
  email: string;
  password: string;
  role_id: RoleId;
  titulo_profesional: string;
  acerca_de: string;
  birth_date: string;
  url_imagen_perfil: string;
  url_imagen_cabecera: string;
  ciudad: string;
  pais: string;
  telefono: string;
  sitio_web: string;
  contador_conexiones: number;
  isMentor: number;
  created_at: string;
  updated_at: string;
}

export interface MockDb {
  users: MockUser[];
  posts: any[];
  experiences: any[];
  educations: any[];
  skills: any[];
  projects: any[];
  teamMembers: any[];
  problems: any[];
  solutions: any[];
  roadmaps: any[];
  updates: any[];
  follows: any[];
  mentors: any[];
  messages: any[];
  investments: any[];
  session: {
    initialized: boolean;
    currentUserId: number | null;
  };
  counters: Record<string, number>;
}

const STORAGE_KEY = "growly-gh-pages-db";
const now = new Date().toISOString();
const image = (seed: number, width = 800, height = 500) =>
  `https://picsum.photos/seed/growly-${seed}/${width}/${height}`;
const avatar = (seed: number) => image(seed, 200, 200);

const createSeedDb = (): MockDb => ({
  users: [
    {
      id: 1,
      name: "Paula",
      surname: "Martinez",
      email: "paula@growly.demo",
      password: "demo123",
      role_id: 3,
      titulo_profesional: "Fundadora de startups sostenibles",
      acerca_de:
        "Emprendedora enfocada en productos digitales de impacto. Trabajo en tecnologia aplicada a sostenibilidad, validacion de mercado y crecimiento de producto.",
      birth_date: "1994-04-11",
      url_imagen_perfil: avatar(1),
      url_imagen_cabecera: image(101, 1200, 300),
      ciudad: "Malaga",
      pais: "Espana",
      telefono: "+34 611 223 344",
      sitio_web: "https://growly-demo.example/paula",
      contador_conexiones: 128,
      isMentor: 0,
      created_at: now,
      updated_at: now,
    },
    {
      id: 2,
      name: "Diego",
      surname: "Ruiz",
      email: "diego@capital.demo",
      password: "demo123",
      role_id: 2,
      titulo_profesional: "Business Angel en climate tech",
      acerca_de:
        "Inversor privado con foco en software B2B, energia limpia y automatizacion industrial. Acompano equipos en early stage.",
      birth_date: "1988-09-19",
      url_imagen_perfil: avatar(2),
      url_imagen_cabecera: image(102, 1200, 300),
      ciudad: "Madrid",
      pais: "Espana",
      telefono: "+34 622 334 455",
      sitio_web: "https://growly-demo.example/diego",
      contador_conexiones: 242,
      isMentor: 0,
      created_at: now,
      updated_at: now,
    },
    {
      id: 3,
      name: "Lucia",
      surname: "Serrano",
      email: "lucia@health.demo",
      password: "demo123",
      role_id: 3,
      titulo_profesional: "CEO en health analytics",
      acerca_de:
        "Construyo soluciones de datos para clinicas privadas. Me interesan la interoperabilidad, la experiencia de paciente y las operaciones asistidas por IA.",
      birth_date: "1991-01-05",
      url_imagen_perfil: avatar(3),
      url_imagen_cabecera: image(103, 1200, 300),
      ciudad: "Barcelona",
      pais: "Espana",
      telefono: "+34 633 445 566",
      sitio_web: "https://growly-demo.example/lucia",
      contador_conexiones: 179,
      isMentor: 0,
      created_at: now,
      updated_at: now,
    },
    {
      id: 4,
      name: "Alvaro",
      surname: "Gil",
      email: "alvaro@mentor.demo",
      password: "demo123",
      role_id: 3,
      titulo_profesional: "CTO y mentor de producto",
      acerca_de:
        "Ayudo a equipos a pasar de MVP a producto escalable con foco en arquitectura, metricas de uso y discovery continuo.",
      birth_date: "1987-06-21",
      url_imagen_perfil: avatar(4),
      url_imagen_cabecera: image(104, 1200, 300),
      ciudad: "Valencia",
      pais: "Espana",
      telefono: "+34 644 556 677",
      sitio_web: "https://growly-demo.example/alvaro",
      contador_conexiones: 301,
      isMentor: 1,
      created_at: now,
      updated_at: now,
    },
    {
      id: 5,
      name: "Sara",
      surname: "Lopez",
      email: "sara@mentor.demo",
      password: "demo123",
      role_id: 2,
      titulo_profesional: "Mentora en marketing de crecimiento",
      acerca_de:
        "Trabajo con equipos de consumo y SaaS para definir posicionamiento, canales de adquisicion y mensajes claros para captar usuarios.",
      birth_date: "1990-12-09",
      url_imagen_perfil: avatar(5),
      url_imagen_cabecera: image(105, 1200, 300),
      ciudad: "Sevilla",
      pais: "Espana",
      telefono: "+34 655 667 788",
      sitio_web: "https://growly-demo.example/sara",
      contador_conexiones: 210,
      isMentor: 1,
      created_at: now,
      updated_at: now,
    },
  ],
  posts: [
    {
      id: 1,
      autor: 1,
      contenido:
        "Hoy cerramos una prueba piloto con 3 coworkings para medir consumo en tiempo real. La adopcion fue mejor de lo esperado y ya estamos preparando la siguiente iteracion.",
      fecha_publicacion: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      imagen: image(201),
      likes: "28",
      comentarios: "4",
      compartidos: "1",
      etiquetas: "energia, saas",
      url: "",
      visibilidad: "Publico",
      hashtags: "#climatetech #startup",
      localizacion: "Malaga",
      archivo_adjunto: "",
      estado: "publicado",
    },
    {
      id: 2,
      autor: 2,
      contenido:
        "He revisado doce oportunidades esta semana. Lo que mas valoro ahora mismo es foco, velocidad de validacion y una narrativa clara de por que el mercado esta listo.",
      fecha_publicacion: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      imagen: "",
      likes: "17",
      comentarios: "3",
      compartidos: "2",
      etiquetas: "inversion",
      url: "",
      visibilidad: "Publico",
      hashtags: "#angelinvesting",
      localizacion: "Madrid",
      archivo_adjunto: "",
      estado: "publicado",
    },
    {
      id: 3,
      autor: 3,
      contenido:
        "Nuestro dashboard de seguimiento clinico ya esta en beta privada. Estamos recogiendo feedback de profesionales sanitarios para afinar workflows.",
      fecha_publicacion: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
      imagen: image(202),
      likes: "35",
      comentarios: "6",
      compartidos: "4",
      etiquetas: "salud",
      url: "",
      visibilidad: "Publico",
      hashtags: "#healthtech #product",
      localizacion: "Barcelona",
      archivo_adjunto: "",
      estado: "publicado",
    },
    {
      id: 4,
      autor: 4,
      contenido:
        "Consejo de hoy para founders: si una metrica no cambia decisiones, no necesita estar en tu tablero principal.",
      fecha_publicacion: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
      imagen: "",
      likes: "44",
      comentarios: "9",
      compartidos: "5",
      etiquetas: "producto",
      url: "",
      visibilidad: "Publico",
      hashtags: "#mentoria #saas",
      localizacion: "Valencia",
      archivo_adjunto: "",
      estado: "publicado",
    },
  ],
  experiences: [
    {
      id: 1,
      usuario_id: 1,
      nombre_empresa: "EcoPulse Labs",
      url_logo_empresa: "",
      puesto: "Founder & Product Lead",
      tipo_empleo: "jornada_completa",
      fecha_inicio: "2023-01-01",
      fecha_fin: null,
      en_curso: 1,
      ubicacion: "Malaga, Espana",
      descripcion:
        "Lidero estrategia de producto, discovery con clientes y roadmap comercial para una solucion SaaS de eficiencia energetica.",
      creado_en: now,
      actualizado_en: now,
    },
    {
      id: 2,
      usuario_id: 1,
      nombre_empresa: "Green Works",
      url_logo_empresa: "",
      puesto: "Innovation Consultant",
      tipo_empleo: "freelance",
      fecha_inicio: "2021-03-01",
      fecha_fin: "2022-11-01",
      en_curso: 0,
      ubicacion: "Remote",
      descripcion:
        "Diseno de pilotos y analisis de adopcion para soluciones B2B relacionadas con energia y operaciones.",
      creado_en: now,
      actualizado_en: now,
    },
  ],
  educations: [
    {
      id: 1,
      usuario_id: 1,
      nombre_institucion: "Universidad de Malaga",
      url_logo_institucion: "",
      grado: "Ingenieria en Organizacion Industrial",
      campo_estudio: "Innovacion",
      fecha_inicio: "2012-09-01",
      fecha_fin: "2016-06-30",
      descripcion: "Base en operaciones, analitica y diseno de procesos.",
      creado_en: now,
      actualizado_en: now,
    },
    {
      id: 2,
      usuario_id: 1,
      nombre_institucion: "IE Business School",
      url_logo_institucion: "",
      grado: "Master en Emprendimiento",
      campo_estudio: "Startup management",
      fecha_inicio: "2018-09-01",
      fecha_fin: "2019-07-15",
      descripcion: "Go-to-market, finanzas para startups y venture building.",
      creado_en: now,
      actualizado_en: now,
    },
  ],
  skills: [
    { id: 1, usuario_id: 1, nombre: "Product discovery" },
    { id: 2, usuario_id: 1, nombre: "Go-to-market" },
    { id: 3, usuario_id: 1, nombre: "SaaS B2B" },
    { id: 4, usuario_id: 3, nombre: "Health analytics" },
    { id: 5, usuario_id: 4, nombre: "Arquitectura de software" },
  ],
  projects: [
    {
      id: 1,
      id_usuario: 1,
      titulo: "EcoPulse AI",
      descripcion: "Plataforma para reducir consumo energetico en espacios de trabajo mediante analitica y automatizacion.",
      categoria: "Tecnología",
      imagen_url: image(301),
      recaudado: 42500,
      meta_financiacion: 90000,
      inversores: 26,
      fecha_inicio: "2025-01-15",
      fecha_fin: "2026-07-30",
      es_destacado: "1",
      sitio_web: "https://ecopulse.demo",
      telefono: "+34 611 223 344",
      correo: "team@ecopulse.demo",
      ubicacion: "Malaga, Espana",
      sobre_proyecto:
        "EcoPulse AI integra sensores, reglas de automatizacion y paneles de seguimiento para oficinas y coworkings que buscan bajar costes sin perder confort.",
      inversion_minima: "500",
      retorno_minimo: "12",
      retorno_maximo: "18",
      plazo_de: "2",
      plazo_hasta: "4",
    },
    {
      id: 2,
      id_usuario: 3,
      titulo: "ClinFlow",
      descripcion: "Herramienta de seguimiento para clinicas privadas que unifica operativa, citas y datos de pacientes.",
      categoria: "Salud",
      imagen_url: image(302),
      recaudado: 68000,
      meta_financiacion: 120000,
      inversores: 34,
      fecha_inicio: "2025-02-01",
      fecha_fin: "2026-08-15",
      es_destacado: "1",
      sitio_web: "https://clinflow.demo",
      telefono: "+34 633 445 566",
      correo: "founders@clinflow.demo",
      ubicacion: "Barcelona, Espana",
      sobre_proyecto:
        "ClinFlow reduce tiempos administrativos y mejora la trazabilidad clinica con un producto modular orientado a medianas cadenas de centros privados.",
      inversion_minima: "750",
      retorno_minimo: "10",
      retorno_maximo: "16",
      plazo_de: "3",
      plazo_hasta: "5",
    },
    {
      id: 3,
      id_usuario: 4,
      titulo: "AgroLens",
      descripcion: "Analitica visual para cooperativas agricolas con prediccion temprana de incidencias y rendimiento.",
      categoria: "Sostenibilidad",
      imagen_url: image(303),
      recaudado: 24000,
      meta_financiacion: 70000,
      inversores: 12,
      fecha_inicio: "2025-03-10",
      fecha_fin: "2026-09-20",
      es_destacado: "0",
      sitio_web: "https://agrolens.demo",
      telefono: "+34 644 556 677",
      correo: "hola@agrolens.demo",
      ubicacion: "Valencia, Espana",
      sobre_proyecto:
        "AgroLens combina captacion visual y modelos predictivos ligeros para cooperativas con operaciones distribuidas y equipos pequenos.",
      inversion_minima: "300",
      retorno_minimo: "9",
      retorno_maximo: "15",
      plazo_de: "2",
      plazo_hasta: "4",
    },
    {
      id: 4,
      id_usuario: 5,
      titulo: "SkillWave",
      descripcion: "Microlearning para equipos comerciales con rutas formativas adaptativas y seguimiento por cohortes.",
      categoria: "Educación",
      imagen_url: image(304),
      recaudado: 51000,
      meta_financiacion: 80000,
      inversores: 19,
      fecha_inicio: "2025-04-03",
      fecha_fin: "2026-10-01",
      es_destacado: "0",
      sitio_web: "https://skillwave.demo",
      telefono: "+34 655 667 788",
      correo: "equipo@skillwave.demo",
      ubicacion: "Sevilla, Espana",
      sobre_proyecto:
        "SkillWave acelera onboarding comercial con contenido breve, seguimiento de performance y recomendacion automatizada de proximos modulos.",
      inversion_minima: "400",
      retorno_minimo: "11",
      retorno_maximo: "17",
      plazo_de: "2",
      plazo_hasta: "3",
    },
  ],
  teamMembers: [
    {
      id: 1,
      proyecto_id: 1,
      nombre: "Paula Martinez",
      descripcion: "Lidera estrategia, discovery con clientes y relaciones con inversores.",
      cargo: "CEO",
    },
    {
      id: 2,
      proyecto_id: 1,
      nombre: "Ivan Torres",
      descripcion: "Especialista en datos e integracion de sensores para entornos industriales y de oficinas.",
      cargo: "CTO",
    },
    {
      id: 3,
      proyecto_id: 2,
      nombre: "Lucia Serrano",
      descripcion: "Experiencia en operaciones sanitarias y producto de datos.",
      cargo: "CEO",
    },
  ],
  problems: [
    { id: 1, problema: "Consumo energetico ineficiente en oficinas con datos dispersos.", id_proyecto: 1 },
    { id: 2, problema: "Procesos administrativos lentos y fragmentados en clinicas privadas.", id_proyecto: 2 },
    { id: 3, problema: "Visibilidad limitada del estado de cultivos y operaciones de campo.", id_proyecto: 3 },
  ],
  solutions: [
    {
      id: 1,
      solucion: "Analitica y alertas operativas",
      solucion_desc: "Panel con metricas en tiempo real, patrones de consumo y recomendaciones accionables por espacio.",
      id_proyecto: 1,
    },
    {
      id: 2,
      solucion: "Workflow clinico unificado",
      solucion_desc: "Agenda, seguimiento y tareas operativas integradas para personal medico y administrativo.",
      id_proyecto: 2,
    },
    {
      id: 3,
      solucion: "Vision artificial ligera",
      solucion_desc: "Captura visual y deteccion temprana de incidencias sin necesidad de infraestructura compleja.",
      id_proyecto: 3,
    },
  ],
  roadmaps: [
    {
      id: 1,
      Titulo: "Piloto multisede",
      Descripcion: "Despliegue en 10 espacios con alertas personalizadas y dashboard de benchmarking.",
      Fecha: "Q2 2026",
      id_proyecto: 1,
    },
    {
      id: 2,
      Titulo: "Modulo de automatizacion",
      Descripcion: "Activacion de reglas y acciones automaticas en climatizacion e iluminacion.",
      Fecha: "Q4 2026",
      id_proyecto: 1,
    },
    {
      id: 3,
      Titulo: "Expansion a grupos clinicos",
      Descripcion: "Integraciones con software externo y despliegue comercial en nuevas regiones.",
      Fecha: "2026",
      id_proyecto: 2,
    },
  ],
  updates: [
    {
      id: 1,
      titulo: "Piloto completado con ahorro medio del 17%",
      descripcion:
        "Hemos cerrado la primera ronda de pruebas con tres clientes y confirmado una reduccion estable de costes energicos.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
      id_proyecto: 1,
    },
    {
      id: 2,
      titulo: "Nueva integracion con medidores inteligentes",
      descripcion:
        "La nueva integracion nos permite leer datos cada 15 minutos y activar recomendaciones casi en tiempo real.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      id_proyecto: 1,
    },
    {
      id: 3,
      titulo: "Primeros 5 centros en beta privada",
      descripcion:
        "ClinFlow ya esta operando con cinco centros piloto y un backlog priorizado por feedback real.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(),
      id_proyecto: 2,
    },
  ],
  follows: [
    { id: 1, follower: 1, following: 2 },
    { id: 2, follower: 1, following: 3 },
    { id: 3, follower: 1, following: 4 },
    { id: 4, follower: 2, following: 1 },
    { id: 5, follower: 3, following: 1 },
  ],
  mentors: [
    {
      id: 1,
      id_usuario: 4,
      especializacion: "Arquitectura de producto",
      descripcion: "Acompano a equipos a escalar desde MVP hasta producto con arquitectura mantenible y roadmap claro.",
    },
    {
      id: 2,
      id_usuario: 5,
      especializacion: "Growth y posicionamiento",
      descripcion: "Trabajo con founders para definir narrativa, canales de adquisicion y activacion inicial.",
    },
  ],
  messages: [
    {
      id: 1,
      sender_id: 2,
      receiver_id: 1,
      content: "He revisado vuestro deck. Me interesa profundizar en retencion y payback de clientes.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      read_at: new Date(Date.now() - 1000 * 60 * 60 * 47).toISOString(),
    },
    {
      id: 2,
      sender_id: 1,
      receiver_id: 2,
      content: "Perfecto, tengo cohortes y datos de uso del piloto listos para compartir.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 47).toISOString(),
      read_at: new Date(Date.now() - 1000 * 60 * 60 * 46).toISOString(),
    },
    {
      id: 3,
      sender_id: 4,
      receiver_id: 1,
      content: "Si quieres, revisamos juntos la estructura del roadmap antes de la siguiente reunion.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
      read_at: null,
    },
    {
      id: 4,
      sender_id: 1,
      receiver_id: 4,
      content: "Me vendria genial. Estoy ordenando hitos por impacto comercial y esfuerzo tecnico.",
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 21).toISOString(),
      read_at: null,
    },
  ],
  investments: [
    {
      id: 1,
      id_usuario: 1,
      id_proyecto: 2,
      invertido: true,
      monto: 1200,
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString(),
    },
    {
      id: 2,
      id_usuario: 2,
      id_proyecto: 1,
      invertido: true,
      monto: 5000,
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    },
  ],
  session: {
    initialized: false,
    currentUserId: null,
  },
  counters: {
    users: 6,
    posts: 5,
    experiences: 3,
    educations: 3,
    skills: 6,
    projects: 5,
    teamMembers: 4,
    problems: 4,
    solutions: 4,
    roadmaps: 4,
    updates: 4,
    follows: 6,
    mentors: 3,
    messages: 5,
    investments: 3,
  },
});

const readDb = (): MockDb | null => {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as MockDb;
  } catch {
    return null;
  }
};

export const writeDb = (db: MockDb) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};

export const getDb = (): MockDb => {
  if (typeof window === "undefined") {
    return createSeedDb();
  }
  const existing = readDb();
  if (existing) {
    return existing;
  }
  const seed = createSeedDb();
  writeDb(seed);
  return seed;
};

export const nextId = (db: MockDb, key: keyof MockDb["counters"]) => {
  const current = db.counters[key];
  db.counters[key] = current + 1;
  return current;
};

export const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
