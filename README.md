# 🌊 Aqua Amazónica PWA — MVP Demo

> Aplicación web progresiva (PWA) de **turismo hídrico sostenible** para la Amazonía del Ecuador.
> Desarrollada por **GEOMASTERSOLUTIONS S.A.S.** para el proyecto académico Aqua Amazónica (ESPOCH).

---

## 📦 ¿Qué hay en este paquete?

Este ZIP contiene **todo el material listo** para que Claude Code (o tú manualmente) construya la PWA siguiendo la especificación. No hay código de la aplicación todavía — solo el setup, los datos, los assets y las instrucciones.

```
aqua-amazonica-pwa/
├── ESPECIFICACION.md           ⭐ DOCUMENTO MAESTRO (1,440+ líneas)
├── manifest.json               ✅ Listo para usar
│
├── data/                       ✅ 6 archivos JSON con todos los datos reales
│   ├── cantones.json           → 7 cantones de la Mancomunidad Ruta del Agua
│   ├── atractivos.json         → 12 atractivos hídricos
│   ├── actividades.json        → Catálogo de actividades
│   ├── categorias-mapa.json    → Filtros del mapa
│   ├── tipos-reporte.json      → Normal/Leve/Grave
│   └── usuario-demo.json       → Perfil de demo (Luisa García)
│
├── assets/
│   ├── css/
│   │   └── tokens.css          ✅ Design tokens completos (paleta exacta de Figma)
│   ├── icons/                  → 51 SVGs extraídos del prototipo
│   └── images/                 → 77 imágenes optimizadas a WebP
│       (cantones, atractivos, escenarios, avatares)
│
├── views/                      ⏳ Vacío - Claude Code lo llenará
│
└── docs/
    ├── screens-reference/      → 17 capturas de las pantallas Figma (referencia visual)
    ├── tokens.json             → Paleta y tipografías originales de Figma
    └── textos_por_pantalla.json → Todos los textos del prototipo
```

---

## 🚀 Cómo empezar

### Paso 1 — Descomprimir el ZIP

Coloca la carpeta `aqua-amazonica-pwa/` donde quieras trabajar. Por ejemplo:

```
D:\PROYECTOS\aqua-amazonica-pwa\
```

### Paso 2 — Abrir Claude Code en la carpeta

```bash
cd D:\PROYECTOS\aqua-amazonica-pwa
claude
```

### Paso 3 — Indicar a Claude Code que lea la especificación

Primer mensaje a Claude Code:

```
Lee el archivo ESPECIFICACION.md completo. Es la guía maestra del proyecto.
Después, lee data/cantones.json y data/atractivos.json para entender los datos.
Confirma que entiendes el alcance y luego empieza con la Fase 1 (Shell de la PWA).
```

### Paso 4 — Ir ejecutando fase por fase

El documento `ESPECIFICACION.md` define **9 fases secuenciales** en su sección 12.
Después de cada fase:

1. Abre `index.html` con Live Server en VS Code (o `python -m http.server`)
2. Verifica visualmente contra las pantallas en `docs/screens-reference/`
3. Si todo OK, pasas a la siguiente fase

La sección 14 del ESPECIFICACION.md tiene los **prompts exactos listos para copiar/pegar** en Claude Code para cada fase.

---

## 🎨 Stack tecnológico

- **HTML5** + **CSS3** (con CSS variables) + **ES Modules**
- **Alpine.js 3** para reactividad
- **Leaflet.js** para el mapa interactivo
- **Dexie.js** sobre IndexedDB (favoritos y reportes)
- **Workbox** para Service Worker
- **Manrope** + **Inter** (Google Fonts)
- Sin build step, sin npm install

## 📱 Capacidades de la PWA

- ✅ Instalable en Android e iOS (sin pasar por tienda)
- ✅ Funciona offline tras la primera visita
- ✅ Splash screen y theme color
- ✅ Bottom navigation nativa
- ✅ Mapa interactivo con marcadores personalizados
- ✅ 17 pantallas navegables
- ✅ Persistencia local de favoritos y reportes

## 🌐 Despliegue

Como es estática, se sube por FTP a **Hostinger** (`public_html/`).
La sección 13 del ESPECIFICACION.md tiene el `.htaccess` listo y la checklist de deployment.

---

## 📞 Soporte

Proyecto desarrollado por:

**Lázaro Batule** — Gerente General
**GEOMASTERSOLUTIONS S.A.S.**
RUC: 2293523072001
El Coca, Francisco de Orellana, Ecuador

---

*Documento generado: 21 de mayo de 2026*
