// ═══════════════════════════════════════════════════════════════════
// VIE BELLE — CREDENCIALES Y DATOS DE CONTACTO (archivo único)
// ═══════════════════════════════════════════════════════════════════
// TODO dato de contacto, red social o credencial del sitio vive AQUÍ.
// Para cambiar un número, correo o red social: editar SOLO este archivo.
// Ninguna página debe tener estos datos escritos a mano.
// ═══════════════════════════════════════════════════════════════════

window.VB_CONFIG = {

  // ── WhatsApp ──────────────────────────────────────────────────────
  // Número en formato internacional SIN "+" ni espacios (para wa.me)
  WHATSAPP_NUMERO: "51984368638",            // ⚠ VALIDAR
  // Mensajes precargados. {item} se reemplaza por el producto/servicio.
  WHATSAPP_MSG_GENERAL:  "Hola Vie Belle, quiero más información.",
  WHATSAPP_MSG_SERVICIO: "Hola Vie Belle, quiero información sobre el servicio: {item}.",
  WHATSAPP_MSG_PRODUCTO: "Hola Vie Belle, quiero reservar el producto: {item}.",

  // ── Correo ────────────────────────────────────────────────────────
  CONTACTO_EMAIL: "hola@viebelle.pe",        // ⚠ VALIDAR — destino del formulario
  // Teléfono para mostrar (formato legible)
  TELEFONO_DISPLAY: "(+51) 984 368 638",     // ⚠ VALIDAR

  // ── Dirección ─────────────────────────────────────────────────────
  DIRECCION_LINEA1: "Comandante Jiménez 178",     // ⚠ VALIDAR
  DIRECCION_LINEA2: "Magdalena del Mar, Lima",    // ⚠ VALIDAR

  // ── Redes sociales ────────────────────────────────────────────────
  INSTAGRAM_HANDLE: "@viebelle.clinic",                       // ⚠ VALIDAR
  INSTAGRAM_URL:    "https://instagram.com/viebelle.clinic",  // ⚠ VALIDAR
  FACEBOOK_URL:     "",   // vacío = no se muestra
  TIKTOK_URL:       "",   // vacío = no se muestra

};

// ── Helper: construye el enlace de WhatsApp con mensaje precargado ──
// VB_WA()                       → mensaje general
// VB_WA('servicio', 'Lipo 360') → mensaje de servicio con el nombre
// VB_WA('producto', 'Faja 360') → mensaje de producto con el nombre
window.VB_WA = function (tipo, item) {
  var c = window.VB_CONFIG;
  var msg = c.WHATSAPP_MSG_GENERAL;
  if (tipo === 'servicio') msg = c.WHATSAPP_MSG_SERVICIO.replace('{item}', item || '');
  if (tipo === 'producto') msg = c.WHATSAPP_MSG_PRODUCTO.replace('{item}', item || '');
  return 'https://wa.me/' + c.WHATSAPP_NUMERO + '?text=' + encodeURIComponent(msg);
};
