# Contexto del proyecto — Réplica estática de easotarget.com

Este fichero resume el estado real para retomar el trabajo otro día sin perder contexto.

## 1. Objetivo

Migrar `easotarget.com` (WordPress antiguo) a sitio estático HTML/CSS/JS manteniendo contenido,
estructura de navegación y activos visuales originales.

## 2. Estado al cierre de hoy (2026-08-31)

- [x] Exportado contenido WP: `easotarget.WordPress.2026-08-25.xml`.
- [x] Exportado medios WP: `easotarget.WordPress.2026-08-25_medios.xml`.
- [x] Descargadas imágenes a local en `assets/img/wp-uploads/` (casi completo).
- [x] Sustituido logo por `assets/img/logo.PNG` en páginas clave.
- [x] Reemplazados placeholders SVG por fotos reales en Home y categorías principales.
- [x] Añadidas galerías y bloques de texto en muchas páginas con mayor déficit.
- [x] Auditoría WP vs HTML generada (`audit_wp_vs_html.csv`, `audit_wp_vs_html_v2.csv`).
- [x] Analizada auditoría SEO externa (SE Ranking, jul-2025, sobre el WordPress antiguo) y comparada con el sitio estático: la mayoría de problemas ya no aplican por el cambio de arquitectura.
- [x] Meta description única + `<link rel="canonical">` en las 46 páginas HTML.
- [x] `robots.txt` y `sitemap.xml` en la raíz.
- [x] Open Graph + Twitter Card en las 45 páginas indexables; JSON-LD `Organization` (home) y `LocalBusiness` (contacto).
- [x] `redirects-legacy-wordpress.csv`: mapeo de URLs antiguas de WordPress → páginas nuevas, listo para convertir a `_redirects`/`.htaccess` cuando se decida el hosting final.
- [x] Repo subido a GitHub: https://github.com/TaliTaladro/easotarget-web (rama `main`). Vista previa por GitHub Pages: https://talitaladro.github.io/easotarget-web/ (sin dominio propio, DNS de `easotarget.com` intencionadamente sin tocar).
- [x] Workflow de GitHub Actions (`check-links.yml`) para detectar enlaces rotos en cada push/PR.
- [ ] Aún quedan páginas con texto resumido respecto al WP original (pendiente de tercera pasada).
- [ ] Formulario de contacto sigue sin backend.

## 3. Excepciones confirmadas por el usuario

1. **No tocar (mantener como excepción):**
   `https://easotarget.com/sistemas-de-control-de-acceso-y-presencia/soluciones-de-accesos-aforo-y-temperatura/`
2. Mantener los enlaces PDF de catálogo existentes (no eliminarlos en la migración).

## 4. Archivos actualizados en la sesión

Cambios importantes aplicados (texto + imágenes):

- `index.html`
- `productos.html`
- `control-acceso.html`
- `servicios.html`
- `tarjetas-plasticas.html`
- `escaner-dni.html`
- `impresoras-tarjetas.html`
- `lectores-tarjetas.html`
- `empresa.html`
- `cerraduras.html`
- `accesorios-tarjetas.html`
- `tarjetas-ciudadanas.html`
- `taquillas-vestuarios.html`
- `control-biometrico.html`
- `gestion-comedores.html`
- `mailings-directos.html`
- `lectores-rfid.html`
- `css/styles.css`

Notas:

- Se añadieron estilos de galerías (`.media-grid`) y media destacada (`.detail-media`).
- Se conservaron los PDF ya enlazados en páginas de accesorios/memorias.

## 5. Medios descargados

- Carpeta principal: `assets/img/wp-uploads/`
- Estructura por año/mes preservada (2016/2017/2020/2021/2023/2025).
- Las imágenes `Sin-título-1..4` quedaron descargadas localmente con nombre mal codificado
  (`Sin-tÃtulo-*.jpg`) por origen; conviene renombrarlas y ajustar referencias si se usan.

## 6. Auditoría y control

Se generaron:

- `wp_pages_inventory.csv`
- `audit_wp_vs_html.csv`
- `audit_wp_vs_html_v2.csv`

Uso: sirven para detectar por página brecha de texto e imágenes frente al XML de WordPress.

## 7. Próximos pasos para la próxima sesión

1. Recalcular auditoría tras los últimos cambios (la `v2` ya está parcialmente desfasada).
2. Completar páginas todavía cortas en texto respecto a WP (prioridad alta):
   - `mobiliario-oficina.html`
   - `lectores-banda.html`
   - `lectores-codigo-barras.html`
   - `suprema.html`
   - `gestion-sociedades.html`
   - `control-eventos.html`
   - `memorias-usb.html`
3. Homogeneizar cabeceras/footers (algunas fichas aún están en formato mínimo legacy).
4. Revisar naming/encoding de ficheros con caracteres acentuados en rutas de imagen.
5. Decidir backend del formulario de contacto antes de publicación.
6. Decidir hosting final (Netlify, Vercel, hosting tradicional…) para poder aplicar redirecciones 301 reales desde `redirects-legacy-wordpress.csv` (GitHub Pages no las soporta).
7. Cuando el usuario lo confirme explícitamente: apuntar el dominio `easotarget.com` (DNS) al hosting elegido. **No hacerlo sin confirmación expresa.**
8. `git`/`gh` ya están instalados en esta máquina; recordar refrescar el `PATH` en cada terminal nueva (ver notas de sesión) antes de usarlos.

## 8. Datos de contacto (consolidados)

- Marca: Easo Target
- Teléfono: 670 414 420
- Dirección fiscal: Paseo Serapio Mugica, 23 – 5º D (Local 18), 20016 Donostia-San Sebastián
- Dirección operativa mostrada: Partida Tossal Redó, 37 Bajo, 03110 Mutxamel (Alicante)

## 9. Repositorio y despliegue

- Repo GitHub: https://github.com/TaliTaladro/easotarget-web (rama `main`)
- Vista previa (GitHub Pages, sin dominio propio): https://talitaladro.github.io/easotarget-web/
- `easotarget.com` NO está apuntado todavía a ningún hosting — pendiente de decisión y confirmación explícita del usuario antes de tocar DNS.
