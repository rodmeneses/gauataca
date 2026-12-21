/**
 * User-facing release notes, newest first. The first entry IS the app version:
 * add a new entry (and bump package.json to match — a test enforces it) for every
 * release worth telling the band about. Members who last saw an older version get
 * the unseen entries in a "What's new" dialog on their next load.
 */
import type { Localized } from '../types';

export interface ChangelogEntry {
  version: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  title: Localized;
  changes: Localized[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.14.0',
    date: '2026-12-20',
    title: { es: 'Reglas para admins', en: 'Admin rules' },
    changes: [
      { es: 'Quien se registra ahora entra como músico; un admin lo puede hacer admin desde su perfil. Nadie puede cambiar su propio rol y la banda siempre conserva al menos un admin.', en: 'New sign-ups now join as band members; an admin can make them admin from their profile. Nobody can change their own role, and the band always keeps at least one admin.' },
      { es: 'Los admins pueden eliminar a un miembro sin actividad en la banda (sin dinero, equipo, foro, asistencia ni votos), por ejemplo una cuenta duplicada.', en: 'Admins can delete a member with no band activity (no money, gear, forum posts, RSVPs or votes), such as a duplicate account.' },
    ],
  },
  {
    version: '0.13.1',
    date: '2026-10-28',
    title: { es: 'Archivar encuestas de fechas', en: 'Archive date polls' },
    changes: [
      { es: 'Los admins pueden archivar encuestas de disponibilidad viejas; quedan en la lista de Archivadas y se pueden restaurar.', en: 'Admins can archive old availability polls; they move to an Archived list and can be restored.' },
      { es: 'Ahora se puede crear un evento desde cualquier opción de una encuesta de disponibilidad, no solo la mejor fecha.', en: 'You can now create an event from any option of an availability poll, not just the best date.' },
    ],
  },
  {
    version: '0.13.0',
    date: '2026-10-26',
    title: { es: 'Encuestas de fechas con horario', en: 'Date polls with hours' },
    changes: [
      { es: 'Las encuestas de disponibilidad ahora aceptan hora de inicio y de fin, y la misma fecha puede aparecer con distintos horarios.', en: 'Availability polls now take a start and end hour, and the same date can appear with different hours.' },
      { es: 'Los admins pueden editar una encuesta de disponibilidad (título, fechas y horas).', en: 'Admins can edit an availability poll (title, dates and hours).' },
      { es: 'Cada encuesta de disponibilidad tiene su enlace para copiar o compartir, y aparece en la búsqueda.', en: 'Each availability poll has a link to copy or share, and shows up in search.' },
    ],
  },
  {
    version: '0.12.4',
    date: '2026-10-25',
    title: { es: 'Duración en minutos', en: 'Duration in minutes' },
    changes: [
      { es: 'La duración de un evento ahora se puede indicar en horas y minutos (p. ej. 15 min o 1h 30min).', en: 'Event duration can now be set in hours and minutes (e.g. 15 min or 1h 30min).' },
    ],
  },
  {
    version: '0.12.3',
    date: '2026-10-23',
    title: { es: 'Pantalla de carga', en: 'Loading screen' },
    changes: [
      { es: 'Al abrir la app ahora se ve el logo con un indicador de carga en vez de rectángulos vacíos.', en: 'Opening the app now shows the logo with a loading spinner instead of empty placeholder boxes.' },
    ],
  },
  {
    version: '0.12.2',
    date: '2026-10-22',
    title: { es: 'Móvil más cómodo', en: 'Smoother mobile' },
    changes: [
      { es: 'Móvil: la búsqueda y los géneros del repertorio quedan fijos al hacer scroll, las acciones de cada canción (editar, compartir, copiar enlace) pasan al detalle (el conteo va dentro de la búsqueda).', en: 'Mobile: repertoire search and genres stay pinned while scrolling, per-song actions (edit, share, copy link) moved into the expanded card (the count now sits in the search field).' },
      { es: 'Móvil: cada pestaña recuerda dónde ibas, cambia con una transición suave y los textos pequeños son más legibles.', en: 'Mobile: each tab remembers your scroll position and fades in, and small text is more legible.' },
      { es: 'Móvil: el botón «Nueva canción» y el saldo del fondo se muestran igual en todas las pestañas, con más espacio bajo los filtros de género.', en: 'Mobile: the New song button and fund balance look the same on every tab, with more room below the genre filters.' },
    ],
  },
  {
    version: '0.12.1',
    date: '2026-10-21',
    title: { es: 'Formularios más seguros', en: 'Safer forms' },
    changes: [
      { es: 'Los formularios ahora validan mejor: equipo, cierre de evento, enlaces (solo http/https), horas, límites de texto, correo y contraseña (mínimo 8 caracteres), y rechazan archivos demasiado grandes o de tipo incorrecto en vez de guardar datos por defecto.', en: 'Forms now validate more: gear, settling events, links (http/https only), times, text lengths, email and password (8+ characters), and reject oversized or wrong-type files instead of silently saving default values.' },
    ],
  },
  {
    version: '0.12.0',
    date: '2026-10-21',
    title: { es: 'Disponibilidad, mejor búsqueda y carga más fluida', en: 'Availability, better search and smoother loading' },
    changes: [
      { es: 'Nueva pestaña Disponibilidad en el calendario: un admin propone varias fechas para una presentación y cada quien marca Puedo, Quizás o No puedo. La app resalta la mejor fecha y, con un toque, crea el evento en ese día.', en: 'New Availability tab in the calendar: an admin proposes several dates for a gig and everyone marks I can, Maybe or Can\'t. The app highlights the best date and, with one tap, creates the event on that day.' },
      { es: 'La búsqueda tolera errores de escritura (“lanera” encuentra “Llanera”), pone primero las coincidencias exactas, tiene filtros por tipo y recuerda tus búsquedas recientes.', en: 'Search now forgives typos (“lanera” finds “Llanera”), puts exact matches first, has filters by type and remembers your recent searches.' },
      { es: 'Mientras carga la app, la pantalla de espera imita la pantalla a la que vas (panel, repertorio, fondo, …) en vez de un bloque genérico.', en: 'While the app loads, the placeholder now mirrors the screen you are heading to (dashboard, repertoire, fund, …) instead of a generic block.' },
    ],
  },
  {
    version: '0.11.0',
    date: '2026-10-19',
    title: { es: 'Enlaces en los eventos', en: 'Event links' },
    changes: [
      { es: 'Ahora puedes agregar enlaces a un evento (documento del setlist, página del lugar, carpeta de Drive…) desde el formulario de edición, igual que en las canciones; aparecen en el detalle del evento.', en: 'You can now add links to an event (setlist doc, venue page, Drive folder…) from the edit form, just like on songs; they show up in the event details.' },
    ],
  },
  {
    version: '0.10.0',
    date: '2026-10-11',
    title: { es: 'Formularios y listas más cómodos', en: 'Smoother forms and lists' },
    changes: [
      { es: 'El logo dentro de la app ahora es igual al ícono de la app instalada: cuadrado redondeado con la bandera, las siete estrellas y la nota musical.', en: 'The in-app logo now matches the installed app icon: rounded-square flag with the seven stars and the music note.' },
      { es: 'Los formularios de eventos, canciones y movimientos avisan junto al campo qué falta o está mal, en vez de dejarte adivinar.', en: 'Event, song and movement forms now tell you right at the field what is missing or wrong instead of leaving you guessing.' },
      { es: 'En el celular, los campos de montos, BPM y correo abren el teclado correcto (numérico, de correo), y los montos aceptan coma decimal.', en: 'On your phone, amount, BPM and email fields open the right keyboard (numeric, email), and amounts accept a decimal comma.' },
      { es: 'Reordena el setlist arrastrando las canciones desde el asa, además de los botones de subir y bajar.', en: 'Reorder a setlist by dragging songs by their handle, in addition to the up and down buttons.' },
      { es: 'Si algo no se guarda por un problema de conexión, el aviso trae un botón Reintentar.', en: 'If a save fails because of a connection problem, the notice now has a Retry button.' },
      { es: 'Nuevo botón Compartir en eventos y canciones (donde tu dispositivo lo permite) y vibración suave al confirmar o fallar una acción.', en: 'New Share button on events and songs (where your device supports it) and a light vibration when an action succeeds or fails.' },
      { es: 'Si el navegador no deja copiar un enlace, ahora aparece un cuadro con el texto ya seleccionado.', en: 'If the browser will not let you copy a link, a dialog now shows it with the text already selected.' },
      { es: 'Al saltar a una canción o movimiento desde otra pantalla, aparece un botón Volver para regresar a donde estabas.', en: 'When you jump to a song or movement from another screen, a Back button appears to return to where you were.' },
    ],
  },
  {
    version: '0.9.1',
    date: '2026-10-10',
    title: { es: 'Resaltado en la búsqueda', en: 'Search highlight' },
    changes: [
      { es: 'Al abrir una canción desde la búsqueda rápida, la tarjeta se resalta un momento para que la encuentres fácil.', en: 'When you open a song from quick search, its card is briefly highlighted so it is easy to spot.' },
    ],
  },
  {
    version: '0.9.0',
    date: '2026-10-09',
    title: { es: 'Fotos más rápidas y avisos de guardado fiables', en: 'Faster photos and reliable save errors' },
    changes: [
      { es: 'Si la base de datos rechaza un cambio (por ejemplo, por falta de permiso), la app ahora lo avisa en vez de mostrar que se guardó.', en: 'When the database rejects a change (for example, no permission), the app now tells you instead of acting as if it saved.' },
      { es: 'Las fotos nuevas cargan más rápido: se suben con una miniatura para las galerías y el navegador las guarda en caché.', en: 'New photos load faster: they are uploaded with a thumbnail for the galleries and cached by the browser.' },
      { es: 'Si una foto no se puede registrar después de subirla, ya no queda un archivo suelto en el almacenamiento.', en: 'If a photo can\'t be registered after uploading, it no longer leaves a stray file in storage.' },
      { es: 'La búsqueda rápida (Ctrl/⌘ K) se maneja con las flechas y Enter, y los lectores de pantalla la entienden mejor; los botones de filtro, el selector de fecha y los avisos también son más accesibles.', en: 'Quick search (Ctrl/⌘ K) now works with the arrow keys and Enter and is better understood by screen readers; filter buttons, the date picker and notifications are more accessible too.' },
      { es: 'Escribir en los formularios es más fluido: la app ya no recalcula todas las listas con cada tecla.', en: 'Typing in forms is smoother: the app no longer recalculates every list on each keystroke.' },
      { es: 'Los avisos de error y las etiquetas de botones que estaban solo en inglés ahora salen en tu idioma.', en: 'Error messages and button labels that were English-only now appear in your language.' },
      { es: 'La vista "Sistema de diseño" ya no aparece en la app (es una herramienta para desarrollo).', en: 'The "Design system" view no longer appears in the app (it is a development tool).' },
    ],
  },
  {
    version: '0.8.0',
    date: '2026-10-08',
    title: { es: 'Más fiable y más rápida', en: 'More reliable and faster' },
    changes: [
      { es: 'Si la app tiene un error inesperado, ahora muestra un aviso con botón para recargar en vez de quedarse en blanco.', en: 'If the app hits an unexpected error it now shows a message with a reload button instead of a blank screen.' },
      { es: 'Si un cambio no se puede guardar, ahora la app te avisa y explica el motivo (sin conexión, sin permiso, sesión vencida…).', en: 'When a change can\'t be saved, the app now tells you and explains why (offline, no permission, session expired…).' },
      { es: 'Si el internet se cae mientras se envían los cambios en cola, ya no se pierden: se reintentan al volver, y si alguno falla se indica cuántos.', en: 'If the connection drops while queued changes are being sent, they are no longer lost: they retry on reconnect, and if any fail you\'re told how many.' },
      { es: 'Si una foto no se sube, el aviso ahora dice cuál falló (y las demás sí se guardan).', en: 'If a photo fails to upload, the message now says which one (the rest still get saved).' },
      { es: 'La app abre más rápido: las pantallas y ventanas se cargan solo cuando las abres.', en: 'The app opens faster: screens and dialogs now load only when you open them.' },
      { es: 'Mejor accesibilidad con teclado y lector de pantalla: la búsqueda, el tour, las notas y el menú de compartir ahora atrapan el foco y lo devuelven al cerrarse.', en: 'Better keyboard and screen-reader accessibility: search, the tour, the notes panel and the share sheet now keep focus inside and return it when closed.' },
      { es: 'Si tu dispositivo pide reducir el movimiento, la app ya no hace desplazamientos animados al saltar a una canción.', en: 'If your device asks for reduced motion, the app no longer animates the scroll when jumping to a song.' },
      { es: 'Al borrar un comentario o un enlace aparece "Deshacer" durante unos segundos en vez de pedir confirmación.', en: 'Deleting a comment or a link now shows an "Undo" for a few seconds instead of asking for confirmation.' },
    ],
  },
  {
    version: '0.7.0',
    date: '2026-10-08',
    title: { es: 'Accesibilidad, modo sin conexión y calendario', en: 'Accessibility, offline mode and calendar' },
    changes: [
      { es: 'Ahora puedes ver quién votó por cada opción en las encuestas de ideas.', en: 'You can now see who voted for each option in idea polls.' },
      { es: 'Pantalla de carga con esqueleto y mensajes claros cuando no hay movimientos, canciones, equipo o ideas.', en: 'A skeleton loading screen and friendly empty messages when there are no transactions, songs, gear or ideas.' },
      { es: 'Suscríbete al calendario de la banda desde Apple, Google u Outlook Calendar con un enlace privado (en Notificaciones, o en tu perfil en el móvil).', en: 'Subscribe to the band calendar from Apple, Google or Outlook Calendar with a private link (under Notifications, or in your profile on mobile).' },
      { es: 'Sin conexión, tus cambios se guardan en cola y se envían solos al volver el internet (mantén la app abierta).', en: 'Offline, your changes are queued and sent automatically when you\'re back online (keep the app open).' },
      { es: 'Los avisos (toasts) y los diálogos ahora se anuncian correctamente con lector de pantalla.', en: 'Toasts and dialogs are now announced properly by screen readers.' },
      { es: 'Las fotos y vistas previas ahora tienen descripción para lectores de pantalla.', en: 'Photos and previews now have descriptions for screen readers.' },
      { es: 'Fijar, archivar, responder asistencia y reaccionar a ideas ahora se ven al instante, sin esperar la recarga de datos.', en: 'Pinning, archiving, RSVPs and reacting to ideas now show up instantly instead of waiting for the data reload.' },
      { es: 'Copiar enlaces o leyendas ahora avisa si el portapapeles falla en vez de decir que se copió.', en: 'Copying links or captions now tells you if the clipboard fails instead of claiming it copied.' },
      { es: 'El idioma de la página ahora se actualiza al cambiar entre español e inglés (mejora lectores de pantalla y traducción automática).', en: 'The page language now updates when you switch between Spanish and English (better for screen readers and auto-translate).' },
    ],
  },
  {
    version: '0.6.1',
    date: '2026-10-07',
    title: { es: 'Foro más ordenado', en: 'Tidier forum' },
    changes: [
      { es: 'Las ideas del foro ahora se ordenan de la más reciente a la más antigua (las fijadas siguen arriba).', en: 'Forum ideas are now sorted newest first (pinned ones stay on top).' },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-10-07',
    title: { es: 'Cancelar eventos', en: 'Cancel events' },
    changes: [
      { es: 'Los administradores pueden cancelar un evento (y reactivarlo): pasa al historial marcado como cancelado.', en: 'Admins can cancel an event (and reinstate it): it moves to history marked as cancelled.' },
    ],
  },
  {
    version: '0.5.0',
    date: '2026-10-03',
    title: { es: 'Encuestas más completas y Enlaces', en: 'Better polls and Links' },
    changes: [
      { es: 'La búsqueda general ahora también encuentra encuestas y enlaces (además de ideas y sus respuestas).', en: 'Global search now also finds polls and links (in addition to ideas and their replies).' },
      { es: 'Los admins pueden agregar opciones a una encuesta ya creada.', en: 'Admins can add options to a poll after it is created.' },
      { es: 'Las encuestas del foro pueden permitir elegir varias opciones.', en: 'Forum polls can allow picking multiple options.' },
      { es: 'Botones más grandes y fáciles de tocar en el móvil.', en: 'Bigger, easier-to-tap buttons on mobile.' },
      { es: 'Nueva sección de Enlaces para carpetas, listas y chats del grupo, con botón para copiar cada enlace. En el móvil, tu perfil ahora está en el avatar de arriba.', en: 'New Links section for the band\'s folders, playlists and chats, with a button to copy each link. On mobile, your profile is now behind the avatar at the top.' },
      { es: 'Puedes quitar tu voto en una encuesta tocando de nuevo la opción elegida.', en: 'You can remove your poll vote by tapping your chosen option again.' },
      { es: 'Crear encuestas es más claro: explicación, botón para quitarla, aviso si está incompleta y etiqueta "Encuesta" en las ideas.', en: 'Creating polls is clearer: a helper line, a remove button, a warning when incomplete, and a "Poll" label on ideas.' },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-09-27',
    title: { es: 'Markdown, enlaces y correcciones', en: 'Markdown, links and fixes' },
    changes: [
      { es: 'Los textos del foro admiten formato Markdown (títulos, negrita, cursiva y listas).', en: 'Forum posts and replies support Markdown (headings, bold, italics and lists).' },
      { es: 'Los enlaces directos se conservan al iniciar sesión con Google, y en el móvil abren la pestaña correcta.', en: 'Shared links survive Google sign-in, and on mobile they open the right tab.' },
      { es: 'Textos corregidos ("1 día", "1 comentario", "Lugar"), eventos cancelados atenuados y "Sin voz" en miembros sin registro vocal.', en: 'Text fixes ("1 day", "1 comment", "Venue"), dimmed cancelled events, and a "No voice" label for members without vocal info.' },
      { es: 'Botones para copiar el enlace de cada idea y respuesta del foro.', en: 'Copy-link buttons for each forum idea and reply.' },
      { es: '"Preparar para Instagram" ahora aparece arriba en el detalle del evento.', en: '"Prepare for Instagram" now appears near the top of the event details.' },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-09-24',
    title: { es: 'Foro más completo y búsqueda', en: 'Richer forum and search' },
    changes: [
      { es: 'Novedades: ahora puedes ver este historial de cambios y se abre solo cuando hay una versión nueva.', en: "What's new: you can now see this changelog, and it opens by itself after a new version." },
      { es: 'Desliza hacia abajo para actualizar en el móvil.', en: 'Pull down to refresh on mobile.' },
      { es: 'Todos los botones de "crear" (evento, tema, canción, movimiento, equipo) tienen el mismo estilo.', en: 'Every "create" button (event, topic, song, transaction, gear) now looks the same.' },
      { es: 'Botón "Ver detalles" para abrir cada hilo del foro.', en: 'A "View details" button to open each forum thread.' },
      { es: 'Ves quién dio like o dislike a ideas y comentarios.', en: 'See who liked or disliked ideas and comments.' },
      { es: 'Agrega un evento a tu calendario (.ics) desde el detalle del evento.', en: 'Add an event to your calendar (.ics) from the event details.' },
      { es: 'Encuestas en las ideas del foro.', en: 'Polls on forum ideas.' },
      { es: 'Fija eventos e ideas, y archiva ideas del foro.', en: 'Pin events and ideas, and archive forum ideas.' },
      { es: 'Borra tus propios comentarios; los saltos de línea se respetan.', en: 'Delete your own comments; line breaks are preserved.' },
      { es: 'Búsqueda global en eventos, canciones, fondo y foro (móvil).', en: 'Global search across events, songs, fund and forum (mobile).' },
      { es: 'Confirmación antes de borrar tomas, fotos/videos de eventos y movimientos del fondo.', en: 'Confirmation before deleting takes, event media and ledger movements.' },
      { es: 'Botón de inicio de sesión con el logo de Google.', en: 'Sign-in button now uses the Google logo.' },
      { es: 'El carrusel de fotos respeta el área segura en la parte superior.', en: 'The photo carousel respects the top safe area.' },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-09-18',
    title: { es: 'Foro y notificaciones', en: 'Forum and notifications' },
    changes: [
      { es: 'Ideas ahora es un foro: temas, comentarios y reacciones.', en: 'Ideas is now a forum: topics, comments and reactions.' },
      { es: 'Notificaciones push, incluido cuando alguien da like a tu idea o comentario.', en: 'Push notifications, including when someone likes your idea or comment.' },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-09-14',
    title: { es: 'Primera versión', en: 'First release' },
    changes: [
      { es: 'Eventos, repertorio, setlists y fondo de la banda.', en: 'Band events, repertoire, setlists and fund.' },
      { es: 'Diseño adaptable a móvil y escritorio, con tema claro y oscuro.', en: 'Responsive design for mobile and desktop, with light and dark themes.' },
      { es: 'Instalable como app (PWA), con la bandera de Venezuela como marca.', en: 'Installable as an app (PWA), with the Venezuelan flag as the brand mark.' },
      { es: 'Edita eventos, agrega géneros; los saldos negativos se ven en rojo.', en: 'Edit events, add genres; negative balances show in red.' },
      { es: 'Los datos se actualizan solos tras cada cambio, con avisos más claros.', en: 'Data refreshes silently after each change, with clearer toasts.' },
      { es: 'Edita y borra movimientos del fondo; los montos de eventos liquidados se sincronizan.', en: 'Edit and delete ledger movements; settled event amounts stay in sync.' },
      { es: 'Categoría de ingreso DTV; "Cachet" ahora se llama "Honorarios"; las donaciones cuentan en las contribuciones.', en: 'DTV income category; "Cachet" is now "Honorarios"; donations count toward member contributions.' },
      { es: 'La fecha de "último ensayo" se calcula con los eventos confirmados.', en: 'The "last rehearsed" date is derived from confirmed events.' },
      { es: 'Enlaces directos a eventos, canciones y movimientos.', en: 'Shareable links to events, songs and ledger movements.' },
      { es: 'Fotos y videos en eventos, con vista previa en la tarjeta, subida múltiple y carrusel a pantalla completa.', en: 'Event photos and videos, with a tile preview, multi-upload and a full-screen carousel.' },
      { es: 'Enlace de metrónomo en las canciones.', en: 'Metronome link on songs.' },
      { es: 'Toca el grupo de RSVP para ver los nombres completos.', en: 'Tap an RSVP group to see full attendee names.' },
    ],
  },
];

export const APP_VERSION = CHANGELOG[0].version;

/**
 * Entries newer than `seen` (the last version the user acknowledged), newest first.
 * An unknown `seen` value yields just the latest entry rather than the whole history.
 */
export function entriesSince(seen: string | null, log: ChangelogEntry[] = CHANGELOG): ChangelogEntry[] {
  if (seen === null) return [];
  const i = log.findIndex((e) => e.version === seen);
  return i === -1 ? log.slice(0, 1) : log.slice(0, i);
}
