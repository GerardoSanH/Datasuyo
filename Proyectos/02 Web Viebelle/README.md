# Vie Belle — Sitio web

Sitio de cirugía y medicina estética. HTML + CSS + React (vía Babel en el navegador), **sin build**: se abre `index.html` directamente o se sirve como sitio estático (GitHub Pages funciona tal cual).

Desarrollado por **Datasuyo**.

---

## Estructura del proyecto

```
├── index.html                  Inicio
├── nosotros.html               Nosotros
├── servicios.html              Catálogo de servicios
├── productos.html              Tienda
├── resultados.html             Resultados
├── servicio-lipo360.html       Página de servicio (modelo para futuros servicios)
│
├── scripts/
│   ├── credenciales.js         ★ DATOS Y CREDENCIALES — único lugar a editar
│   │                             (WhatsApp, correo, dirección, redes sociales)
│   ├── sections.jsx            Secciones compartidas (nav, footer, contacto…)
│   ├── hero-lux.jsx            Hero giratorio del inicio
│   ├── nosotros.jsx            Componentes de Nosotros
│   ├── resultados.jsx          Componentes de Resultados
│   ├── lightbox.jsx            Visor de imágenes
│   ├── motion.jsx              Animaciones de entrada
│   ├── logo.jsx                Logo e iconos
│   └── title-reveal.js         Efecto de títulos al hacer scroll
│
├── styles/
│   ├── tokens.css              Variables de color/tipografía/espaciado
│   ├── lux.css                 Estilo base (paleta Marfil + Azul Profundo)
│   ├── sections.css            Estilos por sección
│   ├── nosotros.css / resultados.css
│   ├── mobile.css              Ajustes SOLO móvil (≤700px) y tablet (701–900px)
│   └── motion.css / lightbox.css
│
├── assets/                     ★ IMÁGENES — ver manual de imágenes abajo
│   ├── marca/                  Logos
│   ├── doctor/                 Fotos del doctor
│   ├── clinica/                Fotos de la clínica / ambiente
│   ├── servicios/              Fotos de tratamientos
│   ├── productos/              Fotos de producto
│   ├── antes-despues/          Pares de resultados (before/after)
│   ├── equipo/                 Fotos del equipo médico
│   └── texturas/               Texturas de fondo (NO tocar)
│
├── Manual de contenido.html    ★ Documento de validación de textos e imágenes.
│                                 El cliente lo revisa y lo devuelve con los
│                                 datos corregidos; de ahí se transcriben al sitio.
├── Vista Mobile.html           Previsualización en iPhone (las 6 páginas)
├── Vista Tablet.html           Previsualización en iPad
└── doc-page.js / ios-frame.jsx / tweaks-panel.jsx   Soporte de los anteriores
```

---

## MANUAL DE IMÁGENES — dónde poner cada foto

**Regla de oro: guardar la foto nueva con el MISMO nombre de archivo, en la
carpeta indicada.** No hay que tocar código; la web la toma automáticamente.
Formato JPG (los logos PNG con fondo transparente).

### 📁 assets/marca/ — logos
| Archivo | Uso | Tamaño |
|---|---|---|
| `logo-navy-mark.png` | Logo azul — menú de navegación (fondos claros) | PNG transparente, ≥ 400px de alto |
| `logo-ivory-mark.png` | Logo marfil — footer y fondos oscuros | PNG transparente, ≥ 400px de alto |

### 📁 assets/doctor/ — fotos del doctor
| Archivo | Uso | Tamaño |
|---|---|---|
| `dr-ortega.jpg` | Inicio (sección Nosotros), Nosotros (El cirujano), Resultados (cita) | ≥ 1200×1500 · vertical 4:5 |
| `dr-crop.jpg` | Portada de Nosotros | ≥ 1200×1500 · vertical 4:5 |

### 📁 assets/clinica/ — clínica y ambiente
| Archivo | Uso | Tamaño |
|---|---|---|
| `estetica.jpg` | Lámina 3 del hero, cierre de Nosotros (idealmente fachada o interior real) | ≥ 1600×1200 · 4:3 |
| `ambient.jpg` | Fondo de la portada de Resultados | ≥ 1800×1250 · apaisada |

### 📁 assets/servicios/ — fotos de tratamientos
| Archivo | Uso | Tamaño |
|---|---|---|
| `hero-body.jpg` | Lámina 1 del hero (Lipo 360), tarjeta y página Lipo 360 | ≥ 1800×1250 · apaisada |
| `svc-facial.jpg` | Lámina 2 del hero (Rinoplastia), tarjetas Rinoplastia/Lifting | ≥ 1800×1250 · apaisada |
| `svc-torso.jpg` | Tarjeta Aumento mamario | ≥ 1200×900 · 4:3 |
| `facial-eyes.jpg` | Tarjetas Blefaroplastia y Lifting | ≥ 1200×800 · 3:2 |
| `marked-abdomen.jpg` | Panel del hero del Inicio, página Lipo 360 | ≥ 1000×1250 · vertical 4:5 |

### 📁 assets/productos/ — fotos de producto (fondo limpio)
Todos ≥ 1200×900 · 4:3:
`prod-bloqueador.jpg` · `prod-limpiador.jpg` · `prod-faja.jpg` ·
`prod-faja-larga.jpg` · `prod-brasier.jpg` · `prod-gafas.jpg`

**Producto nuevo:** agregar la foto como `prod-<nombre>.jpg` en esta carpeta e
indicar nombre, categoría y precio para conectarlo en el código.

### 📁 assets/antes-despues/ — resultados reales
Un **par por caso**, sufijos `-before` / `-after`, ≥ 1200×800 · apaisada 3:2:

| Caso | Archivos |
|---|---|
| Lipo 360 | `lipo360-before.jpg` + `lipo360-after.jpg` |
| Rinoplastia | `rinoplastia-before.jpg` + `rinoplastia-after.jpg` |
| Aumento mamario | `mamario-before.jpg` + `mamario-after.jpg` |
| Blefaroplastia | `blefaro-before.jpg` + `blefaro-after.jpg` |
| Panel del hero (Inicio) | `ba-before.jpg` + `ba-after.jpg` (≥ 800×800 · cuadrada) |

**Caso nuevo:** mismo patrón `<caso>-before.jpg` / `<caso>-after.jpg` e indicar
el nombre del procedimiento para conectarlo en la galería.

### 📁 assets/equipo/ — equipo médico
Hoy hay 2 placeholders: `team-3.svg`, `team-4.svg`. Reemplazar por fotos
reales `team-3.jpg` / `team-4.jpg` (≥ 800×1000 · vertical 4:5) e indicar
para actualizar la referencia (cambia la extensión).

### 📁 assets/texturas/ — NO TOCAR
`texture-seda.jpg`, `texture-velo.jpg` — texturas decorativas del fondo.

---

## Datos y credenciales

Todo en **`scripts/credenciales.js`** — único archivo a editar:
- `WHATSAPP_NUMERO` + 3 plantillas de mensaje (general / servicio / producto, con `{item}`)
- `CONTACTO_EMAIL`, `TELEFONO_DISPLAY`, `DIRECCION_LINEA1/2`
- `INSTAGRAM_HANDLE`, `INSTAGRAM_URL`, `FACEBOOK_URL`, `TIKTOK_URL` (vacías = no se muestran)

Los campos marcados `⚠ VALIDAR` son provisionales inventados por IA.

## Validación de contenido

`Manual de contenido.html` lista TODOS los textos e imágenes del sitio por
bloques con código (IN-01, SE-03…). El cliente escribe sus correcciones en las
casillas de Observaciones y devuelve el archivo; de ahí se transcriben los
cambios al sitio. Ojo: las observaciones escritas en el navegador se guardan
en ESE navegador — para enviarlas, exportar a PDF (Ctrl+P) o editar el HTML.

## Pendientes de backend
- Formulario de contacto: hoy simula el envío. Conectar a correo/CRM (destino ya definido en `CONTACTO_EMAIL`).
- Newsletter del footer: sin conexión.
- Mapa de Google en Contacto: falta integrar con la ubicación real.
- Video "Ver cómo funciona" del hero: falta el video real.
