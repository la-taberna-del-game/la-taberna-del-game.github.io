// La Taberna del Game: invitación, contador en vivo y hora del cine.

// ⚠️ Pon aquí el código de una invitación que NO caduque (lo que va después de discord.gg/).
const INVITACION = "DX5tpgdW4j";

const CINE = { dia: 6 /* sábado (0 = domingo) */, hora: 21, minuto: 0, zona: "Europe/Madrid" };

const PAISES = [
  ["🇪🇸 España", "Europe/Madrid"],
  ["🇨🇴 Colombia", "America/Bogota"],
  ["🇲🇽 México", "America/Mexico_City"],
  ["🇦🇷 Argentina", "America/Argentina/Buenos_Aires"],
  ["🇨🇱 Chile", "America/Santiago"],
  ["🇵🇪 Perú", "America/Lima"],
];

// ---------- Invitación ----------
function prepararInvitacion() {
  if (!INVITACION) return;
  const url = `https://discord.gg/${INVITACION}`;
  for (const enlace of document.querySelectorAll("[data-invitacion]")) {
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener";
  }
}

// ---------- Miembros en línea (API pública de invitaciones de Discord) ----------
async function mostrarEstado() {
  if (!INVITACION) return;
  try {
    const r = await fetch(`https://discord.com/api/v10/invites/${INVITACION}?with_counts=true`);
    if (!r.ok) return;
    const datos = await r.json();
    const total = datos.approximate_member_count;
    const enLinea = datos.approximate_presence_count;
    if (!total) return;
    const fmt = new Intl.NumberFormat("es");
    document.getElementById("estado-texto").textContent =
      `${fmt.format(enLinea)} en línea · ${fmt.format(total)} miembros`;
    document.getElementById("estado").hidden = false;
  } catch {
    // Sin conexión o bloqueado: la página funciona igual sin el contador.
  }
}

// ---------- Hora del cine ----------
// Diferencia en ms entre la hora local de `zona` y UTC en el instante `fecha`.
function desfase(fecha, zona) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zona, hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(fecha).map((x) => [x.type, x.value])
  );
  const comoUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return comoUTC - fecha.getTime();
}

// Instante (UTC) en que en `zona` son las hh:mm del día y/m/d.
function instanteEnZona(y, m, d, hh, mm, zona) {
  const aprox = Date.UTC(y, m, d, hh, mm);
  let t = aprox - desfase(new Date(aprox), zona);
  t = aprox - desfase(new Date(t), zona); // segunda pasada por si hay cambio de hora
  return new Date(t);
}

function proximaSesion(ahora = new Date()) {
  // Fecha de hoy en la zona del cine
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: CINE.zona, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short",
    }).formatToParts(ahora).map((x) => [x.type, x.value])
  );
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hoy = dias[p.weekday];
  let faltanDias = (CINE.dia - hoy + 7) % 7;
  for (let intento = 0; intento < 2; intento++) {
    const base = new Date(Date.UTC(+p.year, +p.month - 1, +p.day + faltanDias));
    const sesion = instanteEnZona(
      base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate(), CINE.hora, CINE.minuto, CINE.zona
    );
    if (sesion > ahora) return sesion;
    faltanDias += 7;
  }
  return null;
}

function mostrarCine() {
  const sesion = proximaSesion();
  if (!sesion) return;

  const tuya = new Intl.DateTimeFormat("es", {
    weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
  }).format(sesion);
  document.getElementById("cine-tuya").textContent = tuya.charAt(0).toUpperCase() + tuya.slice(1);

  const ms = sesion - new Date();
  const h = Math.floor(ms / 3_600_000);
  const dias = Math.floor(h / 24);
  const horas = h % 24;
  const minutos = Math.floor((ms % 3_600_000) / 60_000);
  let falta;
  if (dias > 0) falta = `Faltan ${dias} ${dias === 1 ? "día" : "días"} y ${horas} h`;
  else if (h > 0) falta = `Faltan ${h} h y ${minutos} min`;
  else falta = `¡Empieza en ${minutos} min!`;
  document.getElementById("cine-falta").textContent = falta;

  const lista = document.getElementById("cine-paises");
  lista.replaceChildren(
    ...PAISES.map(([nombre, zona]) => {
      const li = document.createElement("li");
      const hora = new Intl.DateTimeFormat("es", { timeZone: zona, hour: "2-digit", minute: "2-digit" }).format(sesion);
      const diaZona = new Intl.DateTimeFormat("es", { timeZone: zona, weekday: "short" }).format(sesion);
      li.innerHTML = `<span></span><b></b>`;
      li.firstChild.textContent = nombre;
      li.lastChild.textContent = `${diaZona} ${hora}`;
      return li;
    })
  );
}

document.getElementById("anio").textContent = new Date().getFullYear();
prepararInvitacion();
mostrarEstado();
mostrarCine();
setInterval(mostrarCine, 60_000);
