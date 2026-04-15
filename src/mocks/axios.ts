import { clone, getDb, nextId, writeDb, type MockDb, type MockUser } from "./db";

type Method = "GET" | "POST" | "PUT" | "DELETE";

interface MockAxiosResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
  config: Record<string, unknown>;
}

class MockAxiosError<T = unknown> extends Error {
  response: MockAxiosResponse<T>;

  constructor(message: string, status: number, data: T) {
    super(message);
    this.name = "MockAxiosError";
    this.response = { data, status, statusText: message, config: {} };
  }
}

const ok = <T>(data: T, status = 200): Promise<MockAxiosResponse<T>> =>
  Promise.resolve({ data, status, statusText: "OK", config: {} });
const fail = <T>(status: number, message: string, data: T) =>
  Promise.reject(new MockAxiosError(message, status, data));
const now = () => new Date().toISOString();
const parseUrl = (input: string) => {
  const url = new URL(input, "http://localhost:8080");
  return {
    pathname: url.pathname,
    segments: url.pathname.split("/").filter(Boolean),
    searchParams: url.searchParams,
  };
};
const base64Url = (value: string) =>
  btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
const cookie = (name: string, value: string | null) => {
  if (value === null) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    return;
  }
  const expires = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
};
const userView = (user: MockUser) => ({
  ...user,
  creado_en: user.created_at,
  actualizado_en: user.updated_at,
  soyMentor: user.isMentor === 1,
  esVerificado: user.role_id !== 1,
});
const tokenFor = (user: MockUser) => {
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      id: user.id,
      name: user.name,
      surname: user.surname,
      profesion: user.titulo_profesional,
      role_id: user.role_id,
      email: user.email,
    }),
  );
  return `${header}.${payload}.growly-demo-signature`;
};
const currentUser = (db: MockDb) => {
  if (!db.session.initialized) {
    db.session.initialized = true;
    db.session.currentUserId = 1;
    writeDb(db);
  }
  if (!db.session.currentUserId) {
    cookie("token", null);
    return null;
  }
  const user = db.users.find((item) => item.id === db.session.currentUserId) ?? null;
  if (!user) {
    db.session.currentUserId = null;
    writeDb(db);
    cookie("token", null);
    return null;
  }
  cookie("token", tokenFor(user));
  return user;
};
const requireAuth = (db: MockDb) => {
  const user = currentUser(db);
  if (!user) {
    throw new MockAxiosError("Unauthorized", 401, { Status: "Error", Error: "No active session" });
  }
  return user;
};
const projectById = (db: MockDb, id: number) => db.projects.find((item) => item.id === id);
const assistantReply = (input: string) => {
  const text = input.toLowerCase();
  if (text.includes("riesgo")) {
    return "El proyecto muestra traccion inicial, problema claro y actualizaciones recientes. Aun asi, sigue siendo early stage, asi que la recomendacion es positiva pero con riesgo moderado propio de este tipo de inversiones.";
  }
  if (text.includes("mentor")) {
    return "En la demo puedes descubrir mentores en la comunidad, seguir perfiles y abrir conversaciones. Todo se mantiene en localStorage para que parezca una app completa sin backend.";
  }
  if (text.includes("inversion")) {
    return "Puedes abrir un proyecto del marketplace, revisar metricas, equipo, roadmap y actualizaciones, y simular una inversion o marcarlo como invertido.";
  }
  return "Growly conecta emprendedores, inversores y mentores. Esta demo estatica mantiene feed, perfiles, marketplace, comunidad y mensajeria con datos locales persistidos en el navegador.";
};

const handleGet = (db: MockDb, url: string) => {
  const { pathname, segments, searchParams } = parseUrl(url);

  if (pathname === "/") {
    const user = currentUser(db);
    return user
      ? ok({ Status: "Success", name: user.name, email: user.email, id: user.id, profesion: user.titulo_profesional })
      : ok({ Status: "Error", Error: "No active session" });
  }

  if (pathname === "/logout") {
    db.session.currentUserId = null;
    writeDb(db);
    cookie("token", null);
    return ok({ Status: "Success" });
  }

  requireAuth(db);

  if (pathname === "/user") return ok(clone(db.users.map(userView)));
  if (pathname === "/mentores") return ok(clone(db.users.filter((item) => item.isMentor === 1).map(userView)));

  if (segments[0] === "user" && segments[1]) {
    const user = db.users.find((item) => item.id === Number(segments[1]));
    return user ? ok(clone(userView(user))) : fail(404, "User not found", {});
  }

  if (pathname === "/myPosts") {
    const posts = db.posts
      .filter((item) => item.autor === Number(searchParams.get("id")))
      .sort((a, b) => new Date(a.fecha_publicacion).getTime() - new Date(b.fecha_publicacion).getTime());
    return posts.length ? ok(clone(posts)) : fail(404, "No posts", []);
  }

  if (segments[0] === "experience" && segments[1]) {
    const items = db.experiences.filter((item) => item.usuario_id === Number(segments[1]));
    return items.length ? ok(clone(items)) : fail(404, "No experience", []);
  }

  if (segments[0] === "experiencia" && segments[1] === "edit" && segments[2]) {
    const item = db.experiences.find((candidate) => candidate.id === Number(segments[2]));
    return item ? ok(clone([item])) : fail(404, "Experience not found", []);
  }

  if (segments[0] === "educacion" && segments[1] && segments[1] !== "edit") {
    const items = db.educations.filter((item) => item.usuario_id === Number(segments[1]));
    return items.length ? ok(clone(items)) : fail(404, "No education", []);
  }

  if (segments[0] === "educacion" && segments[1] === "edit" && segments[2]) {
    const item = db.educations.find((candidate) => candidate.id === Number(segments[2]));
    return item ? ok(clone([item])) : fail(404, "Education not found", []);
  }

  if (segments[0] === "habilidad" && segments[1] && segments[1] !== "edit") {
    const items = db.skills.filter((item) => item.usuario_id === Number(segments[1]));
    return items.length ? ok(clone(items)) : fail(404, "No skills", []);
  }

  if (segments[0] === "habilidad" && segments[1] === "edit" && segments[2]) {
    const item = db.skills.find((candidate) => candidate.id === Number(segments[2]));
    return item ? ok(clone([item])) : fail(404, "Skill not found", []);
  }

  if (pathname === "/proyecto") return ok(clone(db.projects));
  if (pathname === "/proyectodestacado") return ok(clone(db.projects.filter((item) => item.es_destacado === "1")));
  if (segments[0] === "proyecto" && segments[1]) return ok(clone(db.projects.filter((item) => item.id_usuario === Number(segments[1]))));

  if (segments[0] === "proyectofind" && segments[1]) {
    const item = projectById(db, Number(segments[1]));
    return item ? ok(clone([item])) : fail(404, "Project not found", []);
  }

  if (segments[0] === "equipo" && segments[1]) return ok(clone(db.teamMembers.filter((item) => item.proyecto_id === Number(segments[1]))));
  if (segments[0] === "problema" && segments[1]) return ok(clone(db.problems.filter((item) => item.id_proyecto === Number(segments[1]))));
  if (segments[0] === "solucion" && segments[1]) return ok(clone(db.solutions.filter((item) => item.id_proyecto === Number(segments[1]))));
  if (segments[0] === "roadmap" && segments[1]) return ok(clone(db.roadmaps.filter((item) => item.id_proyecto === Number(segments[1]))));
  if (segments[0] === "actualizaciones" && segments[1]) return ok(clone(db.updates.filter((item) => item.id_proyecto === Number(segments[1]))));

  if (segments[0] === "inversion" && segments[1] && segments[2]) {
    const active = db.investments.some(
      (item) => item.id_usuario === Number(segments[1]) && item.id_proyecto === Number(segments[2]) && item.invertido,
    );
    return ok(active);
  }

  if (segments[0] === "inversion" && segments[1]) {
    return ok(clone(db.investments.filter((item) => item.id_usuario === Number(segments[1]) && item.invertido)));
  }

  if (segments[0] === "followers" && segments[1]) return ok(clone(db.follows.filter((item) => item.following === Number(segments[1])).map((item) => ({ follower: item.follower }))));

  if (segments[0] === "following" && segments[1]) {
    const items = db.follows.filter((item) => item.follower === Number(segments[1]));
    return items.length ? ok(clone(items.map((item) => ({ following: item.following })))) : fail(404, "No following", []);
  }

  if (segments[0] === "mentor" && segments[1]) {
    const items = db.mentors.filter((item) => item.id_usuario === Number(segments[1]));
    return items.length ? ok(clone(items)) : fail(404, "No mentor info", []);
  }

  if (segments[0] === "messages" && segments[1] && segments[2]) {
    const a = Number(segments[1]);
    const b = Number(segments[2]);
    const items = db.messages
      .filter((item) => (item.sender_id === a && item.receiver_id === b) || (item.sender_id === b && item.receiver_id === a))
      .sort((left, right) => new Date(left.created_at).getTime() - new Date(right.created_at).getTime());
    return ok(clone(items));
  }

  if (segments[0] === "contacts" && segments[1]) {
    const userId = Number(segments[1]);
    const contacts = Array.from(
      new Set(
        db.messages.flatMap((item) => {
          if (item.sender_id === userId) return [item.receiver_id];
          if (item.receiver_id === userId) return [item.sender_id];
          return [];
        }),
      ),
    );
    return ok(clone(contacts));
  }

  return fail(404, "Endpoint not implemented", { pathname });
};

const handlePost = (db: MockDb, url: string, body?: any) => {
  const { pathname } = parseUrl(url);

  if (pathname === "/user/login") {
    const user = db.users.find((item) => item.email === body?.email && item.password === body?.password);
    if (!user) return ok({ Result: "Error." });
    db.session.initialized = true;
    db.session.currentUserId = user.id;
    writeDb(db);
    cookie("token", tokenFor(user));
    return ok({ Result: "Success." });
  }

  if (pathname === "/user/register") {
    const user: MockUser = {
      id: nextId(db, "users"),
      name: body?.name ?? "Nuevo",
      surname: body?.surname ?? "Usuario",
      email: body?.email ?? `user${Date.now()}@growly.demo`,
      password: body?.password ?? "demo123",
      role_id: Number(body?.role_id ?? 2) as 1 | 2 | 3,
      titulo_profesional: body?.titulo_profesional ?? "Usuario",
      acerca_de: "Perfil creado en la demo estatica de Growly.",
      birth_date: body?.birth_date ?? "1995-01-01",
      url_imagen_perfil: `https://picsum.photos/seed/growly-${Date.now() % 1000}/200/200`,
      url_imagen_cabecera: `https://picsum.photos/seed/growly-${(Date.now() % 1000) + 100}/1200/300`,
      ciudad: "Madrid",
      pais: "Espana",
      telefono: "",
      sitio_web: "",
      contador_conexiones: 0,
      isMentor: 0,
      created_at: now(),
      updated_at: now(),
    };
    db.users.push(user);
    writeDb(db);
    return ok(clone(user));
  }

  requireAuth(db);

  const pushAndSave = (key: keyof MockDb, item: any) => {
    (db[key] as any[]).push(item);
    writeDb(db);
    return ok(clone(item));
  };

  if (pathname === "/post") {
    return pushAndSave("posts", {
      id: nextId(db, "posts"),
      autor: Number(body?.autor),
      contenido: body?.contenido ?? "",
      fecha_publicacion: now(),
      imagen: body?.imagen ?? "",
      likes: String(body?.likes ?? 0),
      comentarios: String(body?.comentarios ?? 0),
      compartidos: String(body?.compartidos ?? 0),
      etiquetas: body?.etiquetas ?? "",
      url: body?.url ?? "",
      visibilidad: body?.visibilidad ?? "Publico",
      hashtags: body?.hashtags ?? "",
      localizacion: body?.localizacion ?? "",
      archivo_adjunto: body?.archivo_adjunto ?? "",
      estado: body?.estado ?? "publicado",
    });
  }

  if (pathname === "/experience") {
    return pushAndSave("experiences", {
      id: nextId(db, "experiences"),
      usuario_id: Number(body?.usuario_id),
      nombre_empresa: body?.nombre_empresa ?? "",
      url_logo_empresa: "",
      puesto: body?.puesto ?? "",
      tipo_empleo: body?.tipo_empleo ?? "",
      fecha_inicio: body?.fecha_inicio ?? now(),
      fecha_fin: body?.fecha_fin ?? null,
      en_curso: body?.en_curso ? 1 : 0,
      ubicacion: body?.ubicacion ?? "",
      descripcion: body?.descripcion ?? "",
      creado_en: now(),
      actualizado_en: now(),
    });
  }

  if (pathname === "/educacion") {
    return pushAndSave("educations", {
      id: nextId(db, "educations"),
      usuario_id: Number(body?.usuario_id),
      nombre_institucion: body?.nombre_institucion ?? "",
      url_logo_institucion: "",
      grado: body?.grado ?? "",
      campo_estudio: body?.campo_estudio ?? "",
      fecha_inicio: body?.fecha_inicio ?? now(),
      fecha_fin: body?.fecha_fin ?? null,
      descripcion: body?.descripcion ?? "",
      creado_en: now(),
      actualizado_en: now(),
    });
  }

  if (pathname === "/habilidad") {
    return pushAndSave("skills", {
      id: nextId(db, "skills"),
      usuario_id: Number(body?.usuario_id),
      nombre: body?.nombre ?? "",
    });
  }

  if (pathname === "/proyecto") {
    return pushAndSave("projects", {
      id: nextId(db, "projects"),
      id_usuario: Number(body?.id_usuario),
      titulo: body?.titulo ?? "Nuevo proyecto",
      descripcion: body?.descripcion ?? "",
      categoria: body?.categoria ?? "Otros",
      imagen_url: body?.imagen_url || `https://picsum.photos/seed/growly-${Date.now() % 1000}/800/500`,
      recaudado: Number(body?.recaudado ?? 0),
      meta_financiacion: Number(body?.meta_financiacion ?? 0),
      inversores: Number(body?.inversores ?? 0),
      fecha_inicio: body?.fecha_inicio ?? now().slice(0, 10),
      fecha_fin: body?.fecha_fin ?? now().slice(0, 10),
      es_destacado: "0",
      sitio_web: body?.sitio_web ?? "",
      telefono: body?.telefono ?? "",
      correo: body?.correo ?? "",
      ubicacion: body?.ubicacion ?? "",
      sobre_proyecto: body?.sobre_proyecto ?? "",
      inversion_minima: String(body?.inversion_minima ?? 0),
      retorno_minimo: String(body?.retorno_minimo ?? 0),
      retorno_maximo: String(body?.retorno_maximo ?? 0),
      plazo_de: String(body?.plazo_de ?? 0),
      plazo_hasta: String(body?.plazo_hasta ?? 0),
    });
  }

  if (pathname === "/equipo") return pushAndSave("teamMembers", { id: nextId(db, "teamMembers"), proyecto_id: Number(body?.proyecto_id), nombre: body?.nombre ?? "", descripcion: body?.descripcion ?? "", cargo: body?.cargo ?? "" });
  if (pathname === "/problema") return pushAndSave("problems", { id: nextId(db, "problems"), problema: body?.problema ?? "", id_proyecto: Number(body?.id_proyecto) });
  if (pathname === "/solucion") return pushAndSave("solutions", { id: nextId(db, "solutions"), solucion: body?.solucion ?? "", solucion_desc: body?.solucion_desc ?? "", id_proyecto: Number(body?.id_proyecto) });
  if (pathname === "/roadmap") return pushAndSave("roadmaps", { id: nextId(db, "roadmaps"), Titulo: body?.Titulo ?? "", Descripcion: body?.Descripcion ?? "", Fecha: body?.Fecha ?? "", id_proyecto: Number(body?.id_proyecto) });
  if (pathname === "/actualizacion") return pushAndSave("updates", { id: nextId(db, "updates"), titulo: body?.titulo ?? "", descripcion: body?.descripcion ?? "", created_at: now(), id_proyecto: Number(body?.id_proyecto) });

  if (pathname === "/follow") {
    const exists = db.follows.some((item) => item.follower === Number(body?.follower) && item.following === Number(body?.following));
    if (!exists) db.follows.push({ id: nextId(db, "follows"), follower: Number(body?.follower), following: Number(body?.following) });
    writeDb(db);
    return ok({ ok: true });
  }

  if (pathname === "/mentor") {
    const item = { id: nextId(db, "mentors"), id_usuario: Number(body?.id_usuario), especializacion: body?.especializacion ?? "", descripcion: body?.descripcion ?? "" };
    db.mentors.push(item);
    const user = db.users.find((candidate) => candidate.id === item.id_usuario);
    if (user) user.isMentor = 1;
    writeDb(db);
    return ok(clone(item));
  }

  if (pathname === "/messages") return pushAndSave("messages", { id: nextId(db, "messages"), sender_id: Number(body?.sender_id), receiver_id: Number(body?.receiver_id), content: body?.content ?? "", created_at: now(), read_at: null });

  if (pathname === "/inversion") {
    const userId = Number(body?.idUsuario ?? body?.id_usuario);
    const projectId = Number(body?.idProyecto ?? body?.id_proyecto);
    const existing = db.investments.find((item) => item.id_usuario === userId && item.id_proyecto === projectId);
    if (existing) {
      existing.invertido = body?.invertido ?? true;
      writeDb(db);
      return ok(clone(existing));
    }
    return pushAndSave("investments", { id: nextId(db, "investments"), id_usuario: userId, id_proyecto: projectId, invertido: body?.invertido ?? true, monto: 0, created_at: now() });
  }

  if (pathname === "/api/gpt") {
    const prompt = typeof body?.messages === "string" ? body.messages : JSON.stringify(body?.messages ?? "");
    return ok(assistantReply(prompt));
  }

  return fail(404, "Endpoint not implemented", { pathname });
};

const handlePut = (db: MockDb, url: string, body?: any) => {
  const { pathname, segments } = parseUrl(url);
  requireAuth(db);

  if (segments[0] === "user" && segments[1] === "acerca_de" && segments[2]) {
    const user = db.users.find((item) => item.id === Number(segments[2]));
    if (!user) return fail(404, "User not found", {});
    user.acerca_de = body?.acerca_de ?? user.acerca_de;
    user.updated_at = now();
    writeDb(db);
    return ok(clone(user));
  }

  if (segments[0] === "user" && segments[1] === "isMentor" && segments[2]) {
    const user = db.users.find((item) => item.id === Number(segments[2]));
    if (!user) return fail(404, "User not found", {});
    user.isMentor = Number(body?.isMentor ?? 1);
    user.updated_at = now();
    writeDb(db);
    return ok(clone(user));
  }

  if (segments[0] === "user" && segments[1]) {
    const user = db.users.find((item) => item.id === Number(segments[1]));
    if (!user) return fail(404, "User not found", {});
    Object.assign(user, {
      name: body?.name ?? user.name,
      surname: body?.surname ?? user.surname,
      email: body?.email ?? user.email,
      acerca_de: body?.acerca_de ?? user.acerca_de,
      titulo_profesional: body?.titulo_profesional ?? user.titulo_profesional,
      birth_date: body?.birth_date ?? user.birth_date,
      ciudad: body?.ciudad ?? user.ciudad,
      pais: body?.pais ?? user.pais,
      telefono: body?.telefono ?? user.telefono,
      sitio_web: body?.sitio_web ?? user.sitio_web,
      updated_at: now(),
    });
    writeDb(db);
    return ok(clone(user));
  }

  if (segments[0] === "experience" && segments[1]) {
    const item = db.experiences.find((candidate) => candidate.id === Number(segments[1]));
    if (!item) return fail(404, "Experience not found", {});
    Object.assign(item, { ...body, en_curso: body?.en_curso ? 1 : 0, actualizado_en: now() });
    writeDb(db);
    return ok(clone(item));
  }

  if (segments[0] === "educacion" && segments[1]) {
    const item = db.educations.find((candidate) => candidate.id === Number(segments[1]));
    if (!item) return fail(404, "Education not found", {});
    Object.assign(item, { ...body, actualizado_en: now() });
    writeDb(db);
    return ok(clone(item));
  }

  if (segments[0] === "proyectoinvertir" && segments[1]) {
    const project = projectById(db, Number(segments[1]));
    if (!project) return fail(404, "Project not found", {});
    const amount = Number(body?.monto ?? 0);
    project.recaudado += Number.isFinite(amount) ? amount : 0;
    if (amount > 0) project.inversores += 1;
    writeDb(db);
    return ok(clone(project));
  }

  return fail(404, "Endpoint not implemented", { pathname });
};

const handleDelete = (db: MockDb, url: string) => {
  const { pathname, segments } = parseUrl(url);
  requireAuth(db);

  if (segments[0] === "experiencia" && segments[1] === "delete" && segments[2]) {
    db.experiences = db.experiences.filter((item) => item.id !== Number(segments[2]));
    writeDb(db);
    return ok({ ok: true });
  }
  if (segments[0] === "educacion" && segments[1] === "delete" && segments[2]) {
    db.educations = db.educations.filter((item) => item.id !== Number(segments[2]));
    writeDb(db);
    return ok({ ok: true });
  }
  if (segments[0] === "habilidad" && segments[1] === "delete" && segments[2]) {
    db.skills = db.skills.filter((item) => item.id !== Number(segments[2]));
    writeDb(db);
    return ok({ ok: true });
  }
  if (segments[0] === "unfollow" && segments[1] && segments[2]) {
    db.follows = db.follows.filter((item) => !(item.follower === Number(segments[1]) && item.following === Number(segments[2])));
    writeDb(db);
    return ok({ ok: true });
  }

  return fail(404, "Endpoint not implemented", { pathname });
};

const request = <T = unknown>(method: Method, url: string, body?: any) => {
  const db = getDb();
  switch (method) {
    case "GET":
      return handleGet(db, url) as Promise<MockAxiosResponse<T>>;
    case "POST":
      return handlePost(db, url, body) as Promise<MockAxiosResponse<T>>;
    case "PUT":
      return handlePut(db, url, body) as Promise<MockAxiosResponse<T>>;
    case "DELETE":
      return handleDelete(db, url) as Promise<MockAxiosResponse<T>>;
    default:
      return fail(405, "Method not allowed", {});
  }
};

const axios = {
  defaults: {
    withCredentials: false,
  },
  get: <T = unknown>(url: string) => request<T>("GET", url),
  post: <T = unknown>(url: string, body?: any) => request<T>("POST", url, body),
  put: <T = unknown>(url: string, body?: any) => request<T>("PUT", url, body),
  delete: <T = unknown>(url: string) => request<T>("DELETE", url),
};

export default axios;
